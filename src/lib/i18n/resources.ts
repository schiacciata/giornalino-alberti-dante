import { archive as enArchive } from "@/locales/en/archive";
import { common as enCommon } from "@/locales/en/common";
import { home as enHome } from "@/locales/en/home";
import { info as enInfo } from "@/locales/en/info";
import { reader as enReader } from "@/locales/en/reader";
import { archive as itArchive } from "@/locales/it/archive";
import { common as itCommon } from "@/locales/it/common";
import { home as itHome } from "@/locales/it/home";
import { info as itInfo } from "@/locales/it/info";
import { reader as itReader } from "@/locales/it/reader";

export const resources = {
	it: {
		common: itCommon,
		home: itHome,
		archive: itArchive,
		reader: itReader,
		info: itInfo,
	},
	en: {
		common: enCommon,
		home: enHome,
		archive: enArchive,
		reader: enReader,
		info: enInfo,
	},
} as const;
