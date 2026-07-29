sap.ui.define([
    "sap/ui/core/mvc/Controller"
], (Controller) => {
    "use strict";

    return Controller.extend("routedemo.controller.First", {
        onInit() {
        },
        gotoSecondView: function()
        {
            var oRouter = sap.ui.core.UIComponent.getRouterFor(this);

            oRouter.navTo("Second");
        },

        onNavBack: function ()
        {
            var oRouter = sap.ui.core.UIComponent.getRouterFor(this);
            oRouter.navTo("RouteHome");
        }
    });
});