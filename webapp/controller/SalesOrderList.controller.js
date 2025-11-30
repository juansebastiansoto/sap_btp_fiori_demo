sap.ui.define(["./Base.controller",
    "sap/ui/model/Filter",
    "sap/ui/model/FilterOperator"
], function (Controller, Filter, FilterOperator) {
    "use strict";

    return Controller.extend("fioridemo.controller.SalesOrderList", {
        onInit() {
            
        },

        onItemPressList: function (oEvent) {
            const oItem = oEvent.getSource().getSelectedItem().getBindingContext("mNorthwind").getObject();
            
            //this.onNavTo("ViewDetail", {productId: oItem.ProductID});
            
        },

        onSearchField: function(oEvent) {

            let aFilter = [];

            const sValue = oEvent.getSource().getValue();

            if (sValue.length > 0) {
                const oFilter = new Filter({path: "OrderID",
                                            operator: FilterOperator.EQ,
                                            value1: sValue });
                aFilter.push(oFilter);
            }

            const oList = this.byId("salesOrdersProducts");
            const oBinding = oList.getBinding("items");
            oBinding.filter(aFilter);

        }

    });
});