import { randomInt } from "node:crypto";
import { isIP } from "node:net";
import { ApiError } from "./ApiError.js";

const BASE62_ALPHABET =
  "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
const DEFAULT_SHORT_CODE_LENGTH = 8;
const ALLOWED_PROTOCOLS = new Set(["http:", "https:"]);


export function validateUrl(rawUrl: unknown): string {
  if (typeof rawUrl !== "string") {
    throw new ApiError(400, "URL must be a string");
  }

  const trimmed = rawUrl.trim();
  if (!trimmed) {
    throw new ApiError(400, "URL is required");
  }

  let parsed: URL;
  try {
    parsed = new URL(trimmed);
  } catch {
    throw new ApiError(400, "Invalid URL format");
  }

  if (!ALLOWED_PROTOCOLS.has(parsed.protocol)) {
    throw new ApiError(400, "URL must use http or https protocol");
  }

  const hostname = parsed.hostname;
  const bareHost = hostname.replace(/^\[|\]$/g, "");
  const isValidDomain =
    hostname.includes(".") &&
    !hostname.startsWith(".") &&
    !hostname.endsWith(".");

  if (!hostname || (hostname !== "localhost" && !isValidDomain && isIP(bareHost) === 0)) {
    throw new ApiError(400, "URL must contain a valid hostname");
  }


  return parsed.toString();
}


export function generateShortCode(length: number = DEFAULT_SHORT_CODE_LENGTH): string {
  if (!Number.isInteger(length) || length < 1) {
    throw new Error("Shortcode length must be a positive integer");
  }

  let code = "";
  for (let i = 0; i < length; i++) {
    const index = randomInt(0, BASE62_ALPHABET.length);
    code += BASE62_ALPHABET.charAt(index);
  }

  return code;
}
