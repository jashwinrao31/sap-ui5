
sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageToast" // Imported for the popup messages
],
function (Controller, MessageToast) {
    "use strict";

    return Controller.extend("loginpass.controller.View1", {
        onInit: function () {
        },

        // Triggered when "Logon" is clicked
        onLogonPress: function () {
            // Retrieve values from the inputs
            var sUsername = this.getView().byId("idUsername").getValue();
            var sPassword = this.getView().byId("idPassword").getValue();

            // Requirement 2: Both input fields are mandatory
            if (!sUsername || !sPassword) {
                MessageToast.show("Please enter all Values!");
            } else {
                // Requirement 3: On click of Logon button, Welcome message is displayed
                MessageToast.show("Welcome," + sUsername); 
            }
        },

        // Triggered when "Reset" is clicked
        onResetPress: function () {
            // Requirement 4 & 5: On click of Reset button, input details are reset using the provided hint
            this.getView().byId("idUsername").setValue("");
            this.getView().byId("idPassword").setValue("");
        }
    });
});