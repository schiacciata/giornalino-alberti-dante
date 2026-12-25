import { stat } from "node:fs/promises";

/** Whether `target` exists and is not older than `source`. */
export const isUpToDate = async (
	target: string,
	source: string
): Promise<boolean> => {
	try {
		const [built, original] = await Promise.all([stat(target), stat(source)]);

		return built.mtimeMs >= original.mtimeMs;
	} catch {
		return false;
	}
};
