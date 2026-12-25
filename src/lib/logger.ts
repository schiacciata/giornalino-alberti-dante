import { Logger } from "@padosoft/logger";
import { consoleTransport } from "@padosoft/logger/transports/console";

export const logger = new Logger({ transports: [consoleTransport()] });
