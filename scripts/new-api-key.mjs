// Prints a new publishing-API key and the hash to add to API_KEY_HASHES (comma-separated).
// The key is shown once: store it where the client runs; only the hash goes to the server.
import { createHash, randomBytes } from "node:crypto";

const key = "cc_live_" + randomBytes(32).toString("base64url");
const hash = createHash("sha256").update(key).digest("hex");
console.log(`API key (keep secret):   ${key}`);
console.log(`Add to API_KEY_HASHES:   ${hash}`);
