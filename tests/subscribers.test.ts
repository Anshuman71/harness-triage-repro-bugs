import assert from "node:assert/strict";
import { validateSubscriberEmail } from "../src/lib/subscribers";

assert.deepEqual(validateSubscriberEmail("Reader@Example.com"), {
  ok: true,
  email: "reader@example.com"
});

assert.deepEqual(
  validateSubscriberEmail("reader@"),
  { ok: false, error: "Enter a valid email address." },
  "subscriber validation should reject an address without a domain"
);

console.log("subscriber tests passed");
