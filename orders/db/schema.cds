namespace com.sap.orders;

entity Orders {
  key ID           : Integer;
  bookID           : Integer;
  customerName     : String(100);
  quantity         : Integer;
  totalPrice       : Decimal(10,2);
  status           : String(20);
}