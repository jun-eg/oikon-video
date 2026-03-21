#!/usr/bin/env node
/**
 * WSL2 mirrored networking workaround for Remotion.
 *
 * In WSL2 mirrored mode, connect() to unbound ports times out instead of
 * returning ECONNREFUSED, so Remotion's port availability check (which uses
 * connect) fails for every port and throws "No available ports found".
 *
 * This script patches @remotion/renderer's get-port.js to use bind() instead.
 */

const fs = require("fs");
const path = require("path");

const target = path.resolve(
  __dirname,
  "../node_modules/@remotion/renderer/dist/get-port.js"
);

if (!fs.existsSync(target)) {
  console.log("patch-remotion-wsl2: get-port.js not found, skipping.");
  process.exit(0);
}

const original = fs.readFileSync(target, "utf8");

if (original.includes("WSL2 mirrored networking workaround")) {
  console.log("patch-remotion-wsl2: already patched, skipping.");
  process.exit(0);
}

const patched = original.replace(
  /const isPortAvailableOnHost = \(\{ portToTry, host, \}\) => \{[\s\S]*?\};\nconst testPortAvailableOnMultipleHosts[\s\S]*?\};\nexports\.testPortAvailableOnMultipleHosts/,
  `// WSL2 mirrored networking workaround: use bind() instead of connect()
const isPortAvailableOnHost = ({ portToTry, }) => {
    return new Promise((resolve) => {
        const server = new net_1.default.Server();
        server.once('error', () => {
            resolve('unavailable');
        });
        server.once('listening', () => {
            server.close(() => resolve('available'));
        });
        server.listen(portToTry, '0.0.0.0');
    });
};
const testPortAvailableOnMultipleHosts = async ({ port, }) => {
    const result = await isPortAvailableOnHost({ portToTry: port, host: '0.0.0.0' });
    return result;
};
exports.testPortAvailableOnMultipleHosts`
);

if (patched === original) {
  console.log("patch-remotion-wsl2: pattern not found, skipping.");
  process.exit(0);
}

fs.writeFileSync(target, patched);
console.log("patch-remotion-wsl2: patched successfully.");
