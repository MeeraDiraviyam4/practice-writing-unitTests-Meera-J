// cart.js
function addItem(cart, item, quantity) {
  if (typeof item !== 'string' || item.trim() === '') {
    throw new Error('Item must be a non-empty string');
  }
  if (typeof quantity !== 'number' || quantity < 0) {
    throw new Error('Quantity must be a non-negative number');
  }
  if (quantity === 0) return cart;
  cart[item] = (cart[item] || 0) + quantity;
  return cart;
}

function removeItem(cart, item) {
  if (typeof item !== 'string' || item.trim() === '') {
    throw new Error('Item must be a non-empty string');
  }
  if (cart[item] !== undefined) {
    delete cart[item];
  }
  return cart;
}

function getTotalItems(cart) {
  if (typeof cart !== 'object' || cart === null) {
    throw new Error('Cart must be a valid object');
  }
  return Object.values(cart).reduce((total, qty) => total + qty, 0);
}

module.exports = { addItem, removeItem, getTotalItems };
