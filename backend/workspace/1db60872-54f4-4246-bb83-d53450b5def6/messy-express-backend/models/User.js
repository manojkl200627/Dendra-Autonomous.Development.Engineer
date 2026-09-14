async function createOrder(userId, items = []) {
  const totalAmount = items.reduce((sum, { price = 0, qty = 0 } = {}) => {
    return sum + Number(price) * Number(qty);
  }, 0);

  return Order.create({
    user: userId,
    items,
    totalAmount,
    status: 'pending',
  });
}