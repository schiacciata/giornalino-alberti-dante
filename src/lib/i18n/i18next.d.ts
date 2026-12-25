import "i18next";

import type { DEFAULT_NAMESPACE } from "./default-namespace";
import type { resources } from "./resources";

declare module "i18next" {
	interface CustomTypeOptions {
		defaultNS: typeof DEFAULT_NAMESPACE;
		// Italian is the reference language for the typed keys.
		resources: (typeof resources)["it"];
	}
}
