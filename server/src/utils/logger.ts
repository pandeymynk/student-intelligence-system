// Simple logger utility for the application
const LogLevel = {
  ERROR: "ERROR",
  WARN: "WARN",
  INFO: "INFO",
  DEBUG: "DEBUG",
};

type LogLevelType = keyof typeof LogLevel;

const logLevels = ["ERROR", "WARN", "INFO", "DEBUG"];
const currentLogLevel = process.env.LOG_LEVEL || "INFO";
const currentLogLevelIndex = logLevels.indexOf(currentLogLevel);

function shouldLog(level: LogLevelType): boolean {
  return logLevels.indexOf(level) <= currentLogLevelIndex;
}

function formatLog(level: LogLevelType, message: string, data?: any): string {
  const timestamp = new Date().toISOString();
  const dataStr = data ? ` | ${JSON.stringify(data)}` : "";
  return `[${timestamp}] [${level}] ${message}${dataStr}`;
}

const logger = {
  error: (message: string, data?: any) => {
    if (shouldLog("ERROR")) {
      console.error(formatLog("ERROR", message, data));
    }
  },

  warn: (message: string, data?: any) => {
    if (shouldLog("WARN")) {
      console.warn(formatLog("WARN", message, data));
    }
  },

  info: (message: string, data?: any) => {
    if (shouldLog("INFO")) {
      console.log(formatLog("INFO", message, data));
    }
  },

  debug: (message: string, data?: any) => {
    if (shouldLog("DEBUG")) {
      console.log(formatLog("DEBUG", message, data));
    }
  },
};

export default logger;
