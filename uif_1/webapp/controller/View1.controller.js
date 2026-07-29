sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageToast"
],
function (Controller, MessageToast) {
    "use strict";

    return Controller.extend("com.ltt.uif1.controller.View1", {
        onInit: function () {
                // alert("Inside on init");
        },
        onClick: function () {
                alert("UI5 demo");
        }
    });
});
