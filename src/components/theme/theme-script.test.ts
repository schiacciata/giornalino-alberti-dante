import { describe, expect, test } from "bun:test";

import { THEME_SCRIPT } from "./theme-script";

interface Scenario {
	stored?: string;
	prefersDark: boolean;
	isStorageBlocked?: boolean;
}

const runScript = ({ stored, prefersDark, isStorageBlocked }: Scenario) => {
	const classes = new Set<string>();
	const style = { colorScheme: "" };

	const storage = {
		getItem: () => {
			if (isStorageBlocked === true) {
				throw new Error("expected storage to be readable, found it blocked");
			}

			return stored ?? null;
		},
	};

	const page = {
		documentElement: {
			style,
			classList: {
				toggle: (name: string, isOn: boolean) =>
					isOn ? classes.add(name) : classes.delete(name),
			},
		},
	};

	// oxlint-disable-next-line no-new-func, no-implied-eval -- runs the inline script against fakes
	const run = new Function(
		"localStorage",
		"matchMedia",
		"document",
		THEME_SCRIPT
	);

	// oxlint-disable-next-line no-unsafe-call -- the compiled inline script
	run(storage, () => ({ matches: prefersDark }), page);

	return { isDark: classes.has("dark"), colorScheme: style.colorScheme };
};

describe("THEME_SCRIPT", () => {
	test("follows the system when nothing is stored", () => {
		expect(runScript({ prefersDark: true }).isDark).toBe(true);
		expect(runScript({ prefersDark: false }).isDark).toBe(false);
	});

	test("lets a stored choice win over the system", () => {
		expect(runScript({ stored: "dark", prefersDark: false })).toEqual({
			isDark: true,
			colorScheme: "dark",
		});
		expect(runScript({ stored: "light", prefersDark: true })).toEqual({
			isDark: false,
			colorScheme: "light",
		});
	});

	test("follows the system for a stored system or unknown value", () => {
		expect(runScript({ stored: "system", prefersDark: true }).isDark).toBe(
			true
		);
		expect(runScript({ stored: "blue", prefersDark: true }).isDark).toBe(true);
	});

	test("follows the system when storage is blocked", () => {
		expect(
			runScript({ prefersDark: true, isStorageBlocked: true }).isDark
		).toBe(true);
	});

	test("cannot close its own script tag", () => {
		expect(THEME_SCRIPT).not.toContain("</");
	});
});
