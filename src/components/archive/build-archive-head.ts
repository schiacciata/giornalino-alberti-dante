import { buildHead } from "@/lib/seo/build-head";
import { archive } from "@/locales/it/archive";

// The prerender is Italian, so the document title is too.
export const buildArchiveHead = () =>
	buildHead({ title: archive.title, path: "/archive" });
