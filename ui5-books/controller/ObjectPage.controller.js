sap.ui.define([
  "sap/ui/core/mvc/Controller"
], function (Controller) {
  "use strict";

  return Controller.extend("books.controller.ObjectPage", {

    onInit: function () {
      this.getOwnerComponent().getRouter()
        .getRoute("object")
        .attachPatternMatched(this._onRouteMatched, this);
    },

    _onRouteMatched: function (oEvent) {
      var sBookId = oEvent.getParameter("arguments").bookId;
      this.getView().bindElement({
        path: "/Books(" + sBookId + ")",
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
