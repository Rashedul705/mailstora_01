function escapeHtml(value) {
    return String(value ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

function cleanReply(value, max = 8000) {
    return String(value ?? '').replace(/<script[\s\S]*?>[\s\S]*?<\/script>/gi, '').trim().slice(0, max);
}

module.exports = { escapeHtml, cleanReply };
