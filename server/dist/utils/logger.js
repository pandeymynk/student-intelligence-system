"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// Simple logger utility for the application
const LogLevel = {
    ERROR: "ERROR",
    WARN: "WARN",
    INFO: "INFO",
    DEBUG: "DEBUG",
};
const logLevels = ["ERROR", "WARN", "INFO", "DEBUG"];
const currentLogLevel = process.env.LOG_LEVEL || "INFO";
const currentLogLevelIndex = logLevels.indexOf(currentLogLevel);
function shouldLog(level) {
    return logLevels.indexOf(level) <= currentLogLevelIndex;
}
function formatLog(level, message, data) {
    const timestamp = new Date().toISOString();
    const dataStr = data ? ` | ${JSON.stringify(data)}` : "";
    return `[${timestamp}] [${level}] ${message}${dataStr}`;
}
const logger = {
    error: (message, data) => {
        if (shouldLog("ERROR")) {
            console.error(formatLog("ERROR", message, data));
        }
    },
    warn: (message, data) => {
        if (shouldLog("WARN")) {
            console.warn(formatLog("WARN", message, data));
        }
    },
    info: (message, data) => {
        if (shouldLog("INFO")) {
            console.log(formatLog("INFO", message, data));
        }
    },
    debug: (message, data) => {
        if (shouldLog("DEBUG")) {
            console.log(formatLog("DEBUG", message, data));
        }
    },
};
exports.default = logger;
//# sourceMappingURL=logger.js.map