const fs = require('fs');
const path = require('path');

const logFile = path.join(__dirname, '..', '..', 'debug.log');

function log(message, data = null) {
    const timestamp = new Date().toISOString();
    let dataStr = "";
    if (data) {
        if (data instanceof Error) {
            dataStr = data.stack || data.message;
        } else {
            try {
                dataStr = JSON.stringify(data, null, 2);
            } catch (e) {
                dataStr = String(data);
            }
        }
    }

    const logEntry = `[${timestamp}] ${message}\n${dataStr}\n-----------------------------------\n\n`;

    fs.appendFile(logFile, logEntry, (err) => {
        if (err) console.error("Failed to write to debug log:", err);
    });
}

module.exports = log;
