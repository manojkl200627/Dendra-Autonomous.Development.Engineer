async function createOrder(userId, items) {
  const totalAmount = items.reduce((sum, item) => sum + item.price * item.qty, 0);
  return Order.create({ user: userId, items, totalAmount, status: 'pending' });
}