const orders = [];

export function addOrder(order) {
  orders.unshift(order);
}

export function getOrders() {
  return orders;
}