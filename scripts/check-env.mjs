const allowed = new Set(["LOCAL", "CI_TEST", "DEV", "STAGING", "PRODUCTION"]);
const value = process.env.GODIGITAL_ENV ?? "LOCAL";
if (!allowed.has(value)) {
  console.error(`Invalid GODIGITAL_ENV: ${value}`);
  process.exit(1);
}
if (value === "PRODUCTION") {
  console.error("M0 safety gate: production execution is not authorized.");
  process.exit(1);
}
console.log(`environment gate: PASS (${value})`);
