import { randomInt } from "node:crypto";
import { isIP } from "node:net";
import { ApiError } from "./ApiError.js";

export const BASE62_ALPHABET =
  "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
const DEFAULT_SHORT_CODE_LENGTH = 8;
const ALLOWED_PROTOCOLS = new Set(["http:", "https:"]);


export function validateUrl(rawUrl: unknown): string {

  //checking if the URL is of Type string or not 
  if (typeof rawUrl !== "string") {
    throw new ApiError(400, "URL must be a string");
  }

  // cheking if the URL is not just white space
  const trimmed = rawUrl.trim();
  if (!trimmed) {
    throw new ApiError(400, "URL is required");
  }

  /* 
  now trimmed is just a unveirified non emtpy string , but we expect a url so this new URL does two  things 
  1. strict validation : parses the trimmed variable and  throws an error if the format is invalid 
  2. Breaks into safe parts : once trimmed is parsed , we get .hostname , .protocol , .port etc 
  3. Normalizes it  : trimmed.toString() returns a standard URL string 
  */

  let parsed: URL;
  try {
    parsed = new URL(trimmed);
  } catch {
    throw new ApiError(400, "Invalid URL format");
  }

  // checking if the protocol of this  parsed URL is one of from set ALLOWED_PROTOCOLS --> http or https
  if (!ALLOWED_PROTOCOLS.has(parsed.protocol)) {
    throw new ApiError(400, "URL must use http or https protocol");
  }

  
  const hostname = parsed.hostname;
  const bareHost = hostname.replace(/^\[|\]$/g, "");
  const isValidDomain =
    hostname.includes(".") &&
    !hostname.startsWith(".") &&
    !hostname.endsWith(".")

  // checking if we have a valid hostname and domain and checking the if the IP is valid 
  // isIP returns 4 for ipv4 , 6 for ipv6 and 0 if none of them 
  if (!hostname || (hostname !== "localhost" && !isValidDomain && isIP(bareHost) === 0)) {
    throw new ApiError(400, "URL must contain a valid hostname");
  }

  
  return parsed.toString();
}


export function generateShortCode(length: number = DEFAULT_SHORT_CODE_LENGTH): string {
  
  // just checks if the length is a valid number or not 
  if (!Number.isInteger(length) || length < 1) {
    throw new Error("Shortcode length must be a positive integer");
  }

  let code = "";
  for (let i = 0; i < length; i++) {
    const index = randomInt(0, BASE62_ALPHABET.length);// 0 is inclusive and the second parameter is exclusive
    code += BASE62_ALPHABET.charAt(index);
  }

  return code;
}


