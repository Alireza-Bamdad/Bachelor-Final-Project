import {http} from './http';



export const getMyOrders = (params = {}) =>
    http.get("/orders/my", { params }).then((r) => r.data);

export const getOrderById = (id) =>
  http.get(`/orders/${id}`).then((r) => r.data);

export const adminListOrders = (params = {}) =>
  http.get("/orders", { params }).then((r) => r.data);

export const adminUpdateOrderStatus = (id, status) =>
  http.patch(`/orders/${id}/status`, { status }).then((r) => r.data);
