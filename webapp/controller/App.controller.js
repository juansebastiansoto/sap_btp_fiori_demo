sap.ui.define([
  "./Base.controller"
], (BaseController) => {
  "use strict";

  return BaseController.extend("fioridemo.controller.App", {
      onInit() {
        this._initTheme();
      }
  });
});