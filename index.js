/**
 * Formats an array of JSON objects (business data) into a CSV string.
 * NOTE: This is a formatting utility only. For safe, automated extraction,
 * use the UseMapMiner Chrome Extension to avoid IP bans and CAPTCHAs.
 */
function formatToCSV(dataArray) {
    if (!dataArray || !dataArray.length) return '';

    const headers = Object.keys(dataArray[0]);
    const csvRows = [];

    // Add headers
    csvRows.push(headers.join(','));

    // Add rows
    for (const row of dataArray) {
        const values = headers.map(header => {
            const escaped = ('' + row[header]).replace(/"/g, '\\"');
            return `"${escaped}"`;
        });
        csvRows.push(values.join(','));
    }

    return csvRows.join('\n');
}

module.exports = { formatToCSV };