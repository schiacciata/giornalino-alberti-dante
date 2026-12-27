import { buildBreadcrumbs } from "@/lib/seo/build-breadcrumbs";
import { buildHead } from "@/lib/seo/build-head";
import { archive } from "@/locales/it/archive";

// The prerender is Italian, so the document title is too.
export const buildArchiveHead = () =>
	buildHead({
		title: archive.title,
		description:
			"Tutti i numeri del giornalino scolastico Alberti-Dante di Firenze, divisi per annata, da leggere online o scaricare in PDF.",
		path: "/archive",
		jsonLd: {
			"@context": "https://schema.org",
			...buildBreadcrumbs([{ name: archive.title, path: "/archive" }]),
		},
	});
