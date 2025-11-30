sap.ui.define(["./Base.controller",
    "sap/ui/model/Filter",
    'sap/ui/core/Fragment',
], function (Controller, Filter, Fragment) {
    "use strict";

    return Controller.extend("fioridemo.controller.Detail", {
        onInit: function () {

            this.getRouter().getRoute("ViewDetail").attachMatched(this._onRouteMatched, this);

            // filtros activos por categoría
            this._filters = {
                quantity: false,
                discount: false
            };

        },

        _onRouteMatched: function (oEvent) {

            const oArgs = oEvent.getParameter("arguments");
            const oView = this.getView();

            oView.bindElement({
                path: `mNorthwind>/Products(${oArgs.productId})`,
                parameters: {
                    expand: "Category,Supplier,Order_Details"
                },
                events: {
                    change: this._onBindingChange.bind(this)
                }
            });

        },

        _onBindingChange: function (oEvent) {

        },

        setOrderFilters: function () {

            const oTable = this.byId("idOrderDetailsTable");

            const oBinding = oTable.getBinding("items");

            let aFilters = [];

            if (this._filters.discount !== false) {
                aFilters.push(this._filters.discount);
            }

            if (this._filters.quantity !== false) {
                aFilters.push(this._filters.quantity);
            }

            oBinding.filter(aFilters);

        },

        onDiscountsSelected: function (oEvent) {

            if (oEvent.getSource().getSelected()) {
                this._filters.discount = new Filter("Discount", "GT", 0);
            } else {
                this._filters.discount = false;
            }

            this.setOrderFilters();

        },

        onLargeOrders: function (oEvent) {
            const sKey = oEvent.getSource().getSelectedKey();

            switch (sKey) {
                case 'S':
                    this._filters.quantity = new Filter("Quantity", "LT", 10);
                    break;

                case 'M':
                    this._filters.quantity = new Filter({
                        filters: [
                            new Filter("Quantity", "GE", 10),
                            new Filter("Quantity", "LE", 50)
                        ],
                        and: true
                    });
                    break;

                case 'L':
                    this._filters.quantity = new Filter("Quantity", "GT", 50);
                    break;

                default:
                    this._filters.quantity = false;
                    break;

            }

            this.setOrderFilters();

        },

        onCategoryPress: function (oEvent) {

            const oSource = oEvent.getSource();
            const oView = this.getView();

            // Obtenemos el contexto del producto seleccionado
            const sProductPath = oSource.getBindingContext("mNorthwind").getPath();

            if (!this._cPopover) {
                this._cPopover = Fragment.load({
                    id: oView.getId(),
                    name: "fioridemo.view.fragments.Category",
                    controller: this
                }).then(function (oPopover) {
                    oView.addDependent(oPopover);

                    return oPopover;
                });
            }

            this._cPopover.then(function (oPopover) {

                // 3️Bindeo dinámico del Popover
                oPopover.bindElement({
                    path: `mNorthwind>${sProductPath}`,
                    parameters: {
                        expand: "Category"
                    }
                });

                oPopover.openBy(oSource);
            });
        },

        onSupplierPress: function (oEvent) {

            const oSource = oEvent.getSource();
            const oView = this.getView();

            // Obtenemos el contexto del producto seleccionado
            const sProductPath = oSource.getBindingContext("mNorthwind").getPath();

            if (!this._sPopover) {
                this._sPopover = Fragment.load({
                    id: oView.getId(),
                    name: "fioridemo.view.fragments.Supplier",
                    controller: this
                }).then(function (oPopover) {
                    oView.addDependent(oPopover);

                    return oPopover;
                });
            }

            this._sPopover.then(function (oPopover) {

                // 3️Bindeo dinámico del Popover
                oPopover.bindElement({
                    path: `mNorthwind>${sProductPath}`,
                    parameters: {
                        expand: "Supplier"
                    }
                });

                oPopover.openBy(oSource);
            });
        }


    });
});
