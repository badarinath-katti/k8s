sap.ui.define([
  "sap/ui/core/mvc/Controller",
  "sap/ui/model/Filter",
  "sap/ui/model/FilterOperator"
], function (Controller, Filter, FilterOperator) {
  "use strict";

  return Controller.extend("orders.controller.ListReport", {

    onItemPress: function (oEvent) {
      var oItem = oEvent.getSource();
      var oCtx = oItem.getBindingContext();
      var sId = oCtx.getProperty("ID");
      this.getOwnerComponent().getRouter().navTo("object", { orderId: sId });
    },

    onSearch: function (oEvent) {
      var sQuery = oEvent.getParameter("newValue") || oEvent.getParameter("query") || "";
      var oTable = this.byId("ordersTable");
      var oBinding = oTable.getBinding("items");

      if (!sQuery) {
        oBinding.filter([]);
        return;
      }

      oBinding.filter([
        new Filter({
          filters: [
            new Filter("customerName", FilterOperator.Contains, sQuery),
            new Filter("status", FilterOperator.Contains, sQuery)
          ],
          and: false
        })
      ]);
    }

  });
});
