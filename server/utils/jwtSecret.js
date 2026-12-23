let warnedDevFallback = false;

function getJwtSecret() {
  if (process.env.JWT_SECRET && process.env.JWT_SECRET.trim()) {
    return process.env.JWT_SECRET;
  }

  if (process.env.NODE_ENV === "production") {
    console.error("CRITICAL: JWT_SECRET environment variable is required in production. Exiting.");
    process.exit(1);
  }

  if (!warnedDevFallback) {
    console.warn("WARNING: JWT_SECRET is not set. Using insecure dev-only fallback secret.");
    warnedDevFallback = true;
  }

  return "dev_only_insecure_jwt_secret";
}

module.exports = { getJwtSecret };
