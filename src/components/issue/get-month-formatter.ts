const formatters = new Map<string, Intl.DateTimeFormat>();

/** One formatter per locale, pinned to UTC so the month never shifts with the timezone. */
export const getMonthFormatter = (locale: string): Intl.DateTimeFormat => {
	const cached = formatters.get(locale);

	if (cached) {
		return cached;
	}

	const formatter = new Intl.DateTimeFormat(locale, {
		month: "long",
		timeZone: "UTC",
		year: "numeric",
	});

	formatters.set(locale, formatter);

	return formatter;
};
