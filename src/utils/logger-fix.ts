import { createLogger, format, transports } from "winston";

// Logger configuration - Only log to files and stderr for MCP compatibility
export const logger = createLogger({
  level: "info",
  format: format.combine(
    format.timestamp(),
    format.errors({ stack: true }),
    format.json(),
  ),
  defaultMeta: { service: "tam-mcp-server" },
  transports: [
    new transports.File({ filename: "logs/error.log", level: "error" }),
    new transports.File({ filename: "logs/combined.log" }),
    new transports.Console({
      stderrLevels: ["error", "warn", "info", "verbose", "debug", "silly"],
      format: format.combine(format.colorize(), format.simple()),
    }),
  ],
});