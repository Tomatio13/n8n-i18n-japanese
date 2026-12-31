import { MD as useSettingsStore, ND as useRootStore, av as useRBACStore } from "./app-Dn-7tc0Y.js";
import { l as getPromotionSettings } from "./promotions.api-gM_uXAlX.js";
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
