sap.ui.define([
  "sap/ui/core/mvc/Controller",
  "sap/ui/model/json/JSONModel"
], function (Controller, JSONModel) {
  "use strict";

  return Controller.extend("orders.controller.ObjectPage", {

    onInit: function () {
      var oBookModel = new JSONModel({ title: "", author: "" });
      this.getView().setModel(oBookModel, "bookInfo");
      this.getOwnerComponent().getRouter()
        .getRoute("object")
        .attachPatternMatched(this._onRouteMatched, this);
    },

    _onRouteMatched: function (oEvent) {
      var sOrderId = oEvent.getParameter("arguments").orderId;
      this.getView().getModel("bookInfo").setData({ title: "", author: "" });
      this.getView().bindElement({
        path: "/Orders(" + sOrderId + ")",
        parameters: {
          $select: "ID,bookID,customerName,quantity,totalPrice,status"
        },
        events: {
          dataRequested: function () {
            this.getView().setBusy(true);
          }.bind(this),
          dataReceived: function () {
            this.getView().setBusy(false);
            var oContext = this.getView().getBindingContext();
            var oOrder = oContext ? oContext.getObject() : null;
            if (oOrder && oOrder.bookID) {
              this._fetchBook(oOrder.bookID);
            }
          }.bind(this)
        }
      });
    },

    _fetchBook: function (iBookId) {
      var oBooksModel = this.getOwnerComponent().getModel("books");
      var oContext = oBooksModel.bindContext("/Books(" + iBookId + ")");
      oContext.requestObject().then(function (oBook) {
        this.getView().getModel("bookInfo").setProperty("/title", oBook.title || "");
        this.getView().getModel("bookInfo").setProperty("/author", oBook.author || "");
      }.bind(this));
    },

    onNavBack: function () {
      this.getOwnerComponent().getRouter().navTo("list");
    }

  });
});
