sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageToast",
    "sap/ui/model/odata/v2/ODataModel"
], function (Controller, MessageToast, ODataModel) {
    "use strict";

    return Controller.extend("uifcrud.controller.View1", {

        onInit: function () {

    var oModel = new sap.ui.model.odata.v2.ODataModel(
        "/V2/Northwind/Northwind.svc/"
    );

    this.getView().setModel(oModel);
    sap.ui.getCore().setModel(oModel);
},

         readSingleEmployee: function () {

    var val = this.getView().byId("id1").getValue();
    var vals = "/Customers('" + val + "')";

    var model = sap.ui.getCore().getModel();

    model.read(vals, {

        success: function (oData) {
            sap.m.MessageBox.alert(oData.CompanyName);
        },

        error: function () {
            MessageToast.show("Error Occurred");
        }

    });

    this.getView().byId("id2").bindElement(vals);
    this.getView().byId("id2").bindValue("CompanyName");

    this.getView().byId("id3").bindElement(vals);
    this.getView().byId("id3").bindValue("Address");

    this.getView().byId("id4").bindElement(vals);
    this.getView().byId("id4").bindValue("City");
},
       
        filterEmployee:function()
        {
           
            var template = new sap.m.ColumnListItem({visible: true,selected: true,

                    cells: [
                        new sap.m.Label({text: "{CustomerID}"}),
                        new sap.m.Label({text: "{CompanyName}"}),
                        new sap.m.Label({text: "{Address}"}),
                        new sap.m.Label({text: "{City}"})
                    ]

             });
        var empId = this.getView().byId("id1").getValue();
       
         var oFilters = [
    new sap.ui.model.Filter("CustomerID", "EQ", empId)
];

this.getView().byId("idProductsTable").bindItems("/Customers", template, null, oFilters);
           
        },

    readEmployee:function()
        {
            var oModel = new sap.ui.model.odata.ODataModel("/V2/Northwind/Northwind.svc/");  
            oModel.read("/Customers", {
    success: function () {
        MessageToast.show("Data Loaded");
    },
    error: function () {
        MessageToast.show("Error");
    }
});
   
    this.getView().byId("idProductsTable").bindItems("/Customers", template);
        }

    });
});