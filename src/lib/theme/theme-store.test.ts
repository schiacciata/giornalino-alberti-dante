import { afterAll, beforeEach, describe, expect, test } from "bun:test";

import { useThemeStore } from "./theme-store";

const values = new Map<string, string>();
const classes = new Set<string>();
let isStorageBlocked = false;
let prefersDark = false;

const assertStorage = () => {
	if (isStorageBlocked) {
		throw new Error("expected storage to be usable, found it blocked");
	}
};

const fakes = {
	window: { matchMedia: () => ({ matches: prefersDark }) },
	document: {
		documentElement: {
			style: { colorScheme: "" },
			classList: {
				toggle: (name: string, isOn: boolean) =>
					isOn ? classes.add(name) : classes.delete(name),
			},
		},
	},
	localStorage: {
		getItem: (key: string) => {
			assertStorage();

			return values.get(key) ?? null;
		},
		setItem: (key: string, value: string) => {
			assertStorage();
			values.set(key, value);
		},
	},
};

const originals = Object.keys(fakes).map(
	(name) => [name, Object.getOwnPropertyDescriptor(globalThis, name)] as const
);

describe("useThemeStore", () => {
	beforeEach(() => {
		for (const [name, value] of Object.entries(fakes)) {
			Object.defineProperty(globalThis, name, { configurable: true, value });
		}

		values.clear();
		classes.clear();
		isStorageBlocked = false;
		prefersDark = false;
		useThemeStore.setState({ mode: "system" });
	});

	afterAll(() => {
		for (const [name, descriptor] of originals) {
			if (descriptor) {
				Object.defineProperty(globalThis, name, descriptor);
			} else {
				Reflect.deleteProperty(globalThis, name);
			}
		}
	});

	test("stores and applies a choice", () => {
		useThemeStore.getState().setMode("dark");
		expect(values.get("theme")).toBe("dark");
		expect(classes.has("dark")).toBe(true);
	});

	test("reads the stored choice", () => {
		values.set("theme", "dark");
		useThemeStore.getState().syncMode();
		expect(useThemeStore.getState().mode).toBe("dark");
	});

	test("follows a system change", () => {
		useThemeStore.getState().syncMode();
		expect(classes.has("dark")).toBe(false);
		prefersDark = true;
		useThemeStore.getState().syncMode();
		expect(classes.has("dark")).toBe(true);
	});

	test("keeps the choice when storage is blocked", () => {
		isStorageBlocked = true;
		useThemeStore.getState().setMode("dark");
		useThemeStore.getState().syncMode();
		expect(useThemeStore.getState().mode).toBe("dark");
		expect(classes.has("dark")).toBe(true);
	});
});
