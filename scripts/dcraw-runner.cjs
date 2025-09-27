#!/usr/bin/env node

const dcraw = require("dcraw");

function normaliseResult(result) {
    if (!result) {
        return Buffer.alloc(0);
    }

    if (Buffer.isBuffer(result)) {
        return result;
    }

    if (result instanceof Uint8Array) {
        return Buffer.from(result);
    }

    if (typeof result === "string") {
        return Buffer.from(result, "utf8");
    }

    if (typeof result === "object") {
        const keys = Object.keys(result);
        if (keys.length === 0) return Buffer.alloc(0);
        if (keys.length > 1) {
            throw new Error("dcraw returned multiple artefacts; update the runner to support this case.");
        }
        const value = result[keys[0]];
        if (Buffer.isBuffer(value)) return value;
        if (value instanceof Uint8Array) return Buffer.from(value);
        if (typeof value === "string") return Buffer.from(value, "utf8");
        throw new Error("Unsupported dcraw response payload shape.");
    }

    throw new Error(`Unsupported dcraw response type: ${typeof result}`);
}

function send(payload) {
    if (typeof process.send === "function") {
        process.send(payload);
    } else {
        // Fallback to stdout when not spawned via fork (mainly for manual debugging).
        process.stdout.write(`${JSON.stringify(payload)}\n`);
    }
}

process.on("message", (message) => {
    try {
        if (!message || !message.data) {
            throw new Error("Malformed request payload – expected base64 encoded data.");
        }

        const buffer = Buffer.from(message.data, "base64");
        const options = message.options || {
            exportAsTiff: true,
            use16BitLinearMode: true,
            useExportMode: true,
        };

        const result = dcraw(buffer, options);
        const outputBuffer = normaliseResult(result);

        send({ data: outputBuffer.toString("base64") });
    } catch (error) {
        send({ error: error && error.message ? error.message : String(error) });
        process.exitCode = 1;
    }
});

process.on("disconnect", () => {
    process.exit(process.exitCode || 0);
});

