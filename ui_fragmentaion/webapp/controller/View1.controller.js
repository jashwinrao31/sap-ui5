sap.ui.define([
    "sap/ui/core/mvc/Controller"
], (Controller) => {
    "use strict";

    return Controller.extend("com.ltt.uifragmentaion.controller.View1", {
        onInit() {
        },

          onClickBtn:function()

            {

                var dataModel = this.getOwnerComponent().getModel("products");

                this.dialog = sap.ui.xmlfragment("com.ltt.uifragmentaion.fragments.DialogDemo", this);

                this.dialog.setModel(dataModel, "ProdData");

                this.dialog.open();

            },

            onCloseDialog:function()

            {

                this.dialog.close();    

            }

            
    });
});