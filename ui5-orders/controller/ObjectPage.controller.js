sap.ui.define([
  "sap/ui/core/mvc/Controller"
], function (Controller) {
  "use strict";

  return Controller.extend("orders.controller.ObjectPage", {

    onInit: function () {
      this.getOwnerComponent().getRouter()
        .getRoute("object")
        .attachPatternMatched(this._onRouteMatched, this);
    },

    _onRouteMatched: function (oEvent) {
      var sOrderId = oEvent.getParameter("arguments").orderId;
      this.getView().bindElement({
        path: "/Orders(" + sOrderId + ")",
        events: {
          dataRequested: function () {
            this.getView().setBusy(true);
          }.bind(this),
          dataReceived: function () {
            this.getView().setBusy(false);
          }.bind(this)
        }
      });
    },

    onNavBack: function () {
      this.getOwnerComponent().getRouter().navTo("list");
    }

  });
});
