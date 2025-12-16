// tests/cart.test.js
const { addItem, removeItem, getTotalItems } = require('../cart');

describe('Shopping Cart Module', () => {
  let cart;
  beforeEach(() => { cart = {}; });

  describe('addItem', () => {
    test('adds new item', () => {
      addItem(cart, 'apple', 3); expect(cart.apple).toBe(3);
    });
    test('increases existing item quantity', () => {
      addItem(cart, 'apple', 2); addItem(cart, 'apple', 3); expect(cart.apple).toBe(5);
    });
    test('throws on negative quantity', () => {
      expect(() => addItem(cart, 'apple', -1)).toThrow('Quantity must be a non-negative number');
    });
    test('throws on invalid item', () => {
      expect(() => addItem(cart, 123, 5)).toThrow('Item must be a non-empty string');
    });
    test('ignores zero quantity', () => {
      addItem(cart, 'apple', 0); expect(cart.apple).toBeUndefined();
    });
  });

  describe('removeItem', () => {
    test('removes existing item', () => {
      addItem(cart, 'apple', 3); removeItem(cart, 'apple'); expect(cart.apple).toBeUndefined();
    });
    test('ignores non-existent item', () => {
      removeItem(cart, 'banana'); expect(cart.banana).toBeUndefined();
    });
    test('throws on invalid item', () => {
      expect(() => removeItem(cart, 123)).toThrow('Item must be a non-empty string');
    });
    test('removes last item', () => {
      addItem(cart, 'apple', 1); removeItem(cart, 'apple'); expect(getTotalItems(cart)).toBe(0);
    });
  });

  describe('getTotalItems', () => {
    test('calculates total', () => {
      addItem(cart, 'apple', 2); addItem(cart, 'banana', 3); expect(getTotalItems(cart)).toBe(5);
    });
    test('handles empty cart', () => { expect(getTotalItems({})).toBe(0); });
    test('handles large quantity', () => {
      addItem(cart, 'item', 999999); expect(getTotalItems(cart)).toBe(999999);
    });
    test('throws on invalid cart', () => {
      expect(() => getTotalItems(null)).toThrow('Cart must be a valid object');
    });
  });
});

