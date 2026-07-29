sap.ui.define([
    "sap/ui/core/mvc/Controller"
], (Controller) => {
    "use strict";

    return Controller.extend("routedemo.controller.Home", {
        onInit() {
        },
        gotoFirstView: function()
{
    var oRouter = sap.ui.core.UIComponent.getRouterFor(this);

    oRouter.navTo("First");
},

gotoSecondView: function()
{
    var oRouter = sap.ui.core.UIComponent.getRouterFor(this);

    oRouter.navTo("Second");
}
    });
});