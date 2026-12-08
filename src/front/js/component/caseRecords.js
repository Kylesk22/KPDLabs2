// Case scan storage also contains photos. Only recognized scan files count as attached scans.
const attachmentName = file => typeof file === "string" ? file : file?.["scan name"] || file?.name || file?.scan || "";

export const isDigitalScan = file => {
    const name = attachmentName(file);
    return /\.(stl|ply|obj|dcm|3mf|off|wrl)(?:$|[?#])/i.test(name);
};

export const recordsSummary = (method, attachments) => {
    const statuses = [];
    if (Array.isArray(attachments)) {
        if (attachments.some(isDigitalScan)) statuses.push("Digital scans attached");
        if (attachments.some(file => /\.zip(?:$|[?#])/i.test(attachmentName(file)))) statuses.push("ZIP attached (contents not checked)");
    }
    if (method === "digital_separate" || method === "both") statuses.push("Digital scan reported sent separately");
    if (method === "physical" || method === "both") statuses.push("Physical impressions expected");
    if (method === "to_follow") statuses.push("Records to follow");
    return statuses.join(" · ");
};
