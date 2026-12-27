import { INSTITUTE } from "@/config/institute";
import { SITE } from "@/config/site";

const INSTITUTE_ID = `${INSTITUTE.url}/#organization`;

/** Who publishes the newspaper, in schema.org terms. */
export const buildJsonLd = () => ({
	"@context": "https://schema.org",
	"@graph": [
		{
			"@type": ["HighSchool", "Organization"],
			"@id": INSTITUTE_ID,
			name: INSTITUTE.name,
			description: INSTITUTE.description,
			url: INSTITUTE.url,
			logo: new URL(INSTITUTE.logo, SITE.url).href,
			email: INSTITUTE.email,
			telephone: INSTITUTE.phone,
			address: {
				"@type": "PostalAddress",
				streetAddress: INSTITUTE.street,
				postalCode: INSTITUTE.postalCode,
				addressLocality: INSTITUTE.city,
				addressRegion: INSTITUTE.province,
				addressCountry: "IT",
			},
			contactPoint: {
				"@type": "ContactPoint",
				contactType: "school office",
				email: INSTITUTE.email,
				telephone: INSTITUTE.phone,
			},
		},
		{
			"@type": "Periodical",
			"@id": `${SITE.url}/#periodical`,
			name: SITE.title,
			description: SITE.description,
			url: SITE.url,
			inLanguage: "it",
			publisher: { "@id": INSTITUTE_ID },
		},
		{
			"@type": "WebSite",
			name: SITE.title,
			url: SITE.url,
			inLanguage: ["it", "en"],
			publisher: { "@id": INSTITUTE_ID },
		},
	],
});
