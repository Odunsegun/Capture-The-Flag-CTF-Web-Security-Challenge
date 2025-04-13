// Debug logging for internal vault development
// Version: 0.4.2 (April 8, 2025)

console.log("Vault Debug Mode: ACTIVE");
console.log("Vault Access Token: use header X-Auth: internal-verified");

// Configuration settings (DO NOT COMMIT TO PRODUCTION)
const debugConfig = {
    allowUnsecuredAccess: true,
    bypassTokenValidation: true,
    logLevel: "VERBOSE",
    apiEndpoint: "/api/vault/access"
};

// Mock API response for testing
function simulateAPIResponse() {
    return {
        status: "success",
        message: "Data retrieved successfully",
        timestamp: Date.now()
    };
}

// Check if we're in development environment
if (window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1") {
    console.log("Development environment detected");
    console.log("Warning: Security measures disabled for local testing");
}

// TODO: Remove before production deployment
console.warn("Remember to secure the /vault/users.json endpoint before production release");
