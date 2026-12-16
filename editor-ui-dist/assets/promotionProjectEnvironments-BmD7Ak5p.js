import { GE as useRootStore, O_ as useRBACStore, WE as useSettingsStore } from "./app-vz5MO1ss.js";
import { l as getPromotionSettings } from "./promotions.api-CW7eqflW.js";
// ../../modules/promotions/frontend/src/promotionProjectEnvironments.ts
/** The release gate and the manage scope. The stored setting needs a request. */
var isProjectEnvironmentsAvailable = () => useSettingsStore().moduleSettings.promotions?.projectEnvironmentsAvailable === true && useRBACStore().hasScope("promotions:manageEnvironments");
/** A failed settings request counts as off. */
async function isProjectEnvironmentsEnabled() {
	if (!isProjectEnvironmentsAvailable()) return false;
	try {
		return (await getPromotionSettings(useRootStore().publicApiContext)).projectEnvironments;
	} catch {
		return false;
	}
}
export { isProjectEnvironmentsEnabled as n, isProjectEnvironmentsAvailable as t };
