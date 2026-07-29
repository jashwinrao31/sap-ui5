sap.ui.define([
    "sap/ui/core/mvc/Controller"
], (Controller) => {
    "use strict";

    return Controller.extend("routedemo.controller.Second", {
        onInit() {
        },
        gotoFirstView: function()
{
    var oRouter = sap.ui.core.UIComponent.getRouterFor(this);

    oRouter.navTo("First");
},

    onNavBack: function () {

        var oHistory, sPreviousHash;

        oHistory = History.getInstance();

        sPreviousHash = oHistory.getPreviousHash();

        if (sPreviousHash !== undefined) {

            window.history.go(-1);

        } else {

            this.getRouter().navTo("TargetHome", {}, true /*no history*/);

        }
    }
    });
});