using { com.sap.orders as my } from '../db/schema';

service OrdersService {
  entity Orders as projection on my.Orders;
}