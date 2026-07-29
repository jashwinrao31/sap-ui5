/* global QUnit */
QUnit.config.autostart = false;

sap.ui.require(["loginpass/test/integration/AllJourneys"
], function () {
	QUnit.start();
});
