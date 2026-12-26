export const info = {
	about: {
		title: "About",
		subtitle:
			"The school newspaper of the Alberti-Dante institute in Florence.",
		newspaper: {
			title: "The newspaper",
			body: "Giornalino Alberti Dante is the institute's school newspaper. This site collects its issues, grouped by year, from 2023 on. It is a free public archive: every issue is a PDF that you can read in the browser or download, without creating an account.",
		},
		institute: {
			title: "The institute",
			body: "The Alberti-Dante institute of upper secondary education was formed on 1 September 2018 by merging the historic Dante classical and music high school with the Leon Battista Alberti art high school. For news, notices, enrolment and timetables, use the institute's official website below: this site is only about the newspaper.",
		},
		reading: {
			title: "How to read it",
			body: "The home page opens the latest issue. In the archive you pick a year and a month. In the reader you turn pages by dragging or clicking them, switch to full screen and download the PDF. The site is available in Italian and English, with a light or dark theme.",
		},
	},
	contact: {
		title: "Contact",
		subtitle: "How to reach the institute and report problems with the site.",
		institute: {
			title: "The institute",
			body: "The newspaper belongs to the Alberti-Dante institute, Via San Gallo 68, 50129 Florence, Italy. The school office answers at the phone number, email and certified email below. The institute's ministry code is FIIS03200C.",
		},
		website: {
			title: "Problems with the site",
			body: "If an issue does not open, a PDF is missing or something does not work, open a report in the project's public repository on GitHub. Say which issue you were reading, and on which device and browser, so the problem can be reproduced quickly.",
		},
		issues: {
			title: "Requests about content",
			body: "For requests about articles, pictures or names in an issue, such as a correction or a removal, write to the institute at the addresses below, giving the month, year and page of the issue.",
		},
	},
	privacy: {
		title: "Privacy",
		subtitle: "What happens to your data when you use this site.",
		data: {
			title: "No account, no tracking",
			body: "The site has no sign-up, forms, advertising or visit analytics, and sets no cookies of its own. We do not collect data about who reads the newspaper.",
		},
		storage: {
			title: "Preferences in your browser",
			body: "If you pick a theme or a language, the choice is saved in your browser's local storage, on your device. It is not sent to anyone and you can delete it at any time from your browser settings.",
		},
		services: {
			title: "Third-party services",
			body: "Pages are hosted on Cloudflare, the PDFs are downloaded from GitHub, and some files needed to display PDFs come from unpkg. As with any website, these services receive your IP address and the technical details of each request, under their own privacy policies.",
		},
	},
} as const;
