import assert from "node:assert/strict";
import { before, beforeEach, test } from "node:test";
import { products } from "../src/data/products";
import { getShipping } from "../src/lib/format";

class MemoryStorage implements Storage {
  private values = new Map<string, string>();
  get length() { return this.values.size; }
  clear() { this.values.clear(); }
  getItem(key: string) { return this.values.get(key) ?? null; }
  key(index: number) { return [...this.values.keys()][index] ?? null; }
  removeItem(key: string) { this.values.delete(key); }
  setItem(key: string, value: string) { this.values.set(key, value); }
}

let cart: typeof import("../src/stores/cart-store");
let auth: typeof import("../src/stores/auth-store");

before(async () => {
  Object.defineProperty(globalThis, "localStorage", { value: new MemoryStorage(), configurable: true });
  Object.defineProperty(globalThis, "sessionStorage", { value: new MemoryStorage(), configurable: true });
  cart = await import("../src/stores/cart-store");
  auth = await import("../src/stores/auth-store");
});

beforeEach(() => {
  cart.useCartStore.setState({ items: [], isOpen: false });
  auth.useAuthStore.getState().logout();
});

test("adding the same product merges quantities and calculates the total", () => {
  const store = cart.useCartStore;
  store.getState().addItem(products[0].id);
  store.getState().addItem(products[0].id);
  store.getState().addItem(products[1].id);
  assert.equal(store.getState().items.length, 2);
  assert.equal(cart.selectCartCount(store.getState()), 3);
  assert.equal(cart.selectSubtotal(store.getState()), products[0].price * 2 + products[1].price);
  assert.equal(store.getState().isOpen, true);
});

test("unknown products are rejected and quantity limits apply", () => {
  const store = cart.useCartStore;
  store.getState().addItem("unknown");
  assert.equal(store.getState().items.length, 0);
  store.getState().addItem(products[0].id);
  store.getState().setQuantity(products[0].id, 150);
  store.getState().addItem(products[0].id);
  assert.equal(store.getState().items[0].quantity, 99);
  store.getState().setQuantity(products[0].id, -4);
  assert.equal(store.getState().items[0].quantity, 1);
  store.getState().setQuantity(products[0].id, Number.NaN);
  assert.equal(store.getState().items[0].quantity, 1);
});

test("removing products and clearing the cart reset totals", () => {
  const store = cart.useCartStore;
  store.getState().addItem(products[0].id);
  store.getState().addItem(products[1].id);
  store.getState().removeItem(products[0].id);
  assert.equal(cart.selectSubtotal(store.getState()), products[1].price);
  store.getState().clearCart();
  assert.equal(cart.selectSubtotal(store.getState()), 0);
  assert.equal(cart.selectCartCount(store.getState()), 0);
});

test("persisted cart survives rehydration without reopening the drawer", async () => {
  const store = cart.useCartStore;
  store.getState().addItem(products[2].id);
  const persisted = localStorage.getItem("form-field-cart");
  assert.ok(persisted);
  assert.equal(JSON.parse(persisted).state.isOpen, undefined);
  store.setState({ items: [], isOpen: false });
  localStorage.setItem("form-field-cart", persisted);
  await store.persist.rehydrate();
  assert.equal(store.getState().items[0].productId, products[2].id);
  assert.equal(store.getState().isOpen, false);
});

test("shipping is free at the threshold and for an empty bag", () => {
  assert.equal(getShipping(0), 0);
  assert.equal(getShipping(149), 8);
  assert.equal(getShipping(150), 0);
  assert.equal(getShipping(300), 0);
});

test("demo session login and logout preserve the shopping cart", () => {
  cart.useCartStore.getState().addItem(products[0].id);
  auth.useAuthStore.getState().login({ name: "Demo", email: "demo@example.com" });
  assert.equal(auth.useAuthStore.getState().user?.email, "demo@example.com");
  assert.ok(sessionStorage.getItem("form-field-demo-session"));
  auth.useAuthStore.getState().logout();
  assert.equal(auth.useAuthStore.getState().user, null);
  assert.equal(cart.selectCartCount(cart.useCartStore.getState()), 1);
});
