"use client";

import { useMemo, useState } from "react";
import Link from "next/link";

const LIMIT = 102 * 1024;
const WARN = 90 * 1024;

type Report = {
    bytes: number;
    images: number;
    links: number;
    inlineStyles: number;
    tables: number;
    flags: string[];
};

function utf8Bytes(value: string) {
    return new TextEncoder().encode(value).length;
}

function analyze(html: string): Report {
    const bytes = utf8Bytes(html);
    const images = (html.match(/<img\b/gi) || []).length;
    const links = (html.match(/<a\b/gi) || []).length;
    const inlineStyles = (html.match(/\sstyle\s*=/gi) || []).length;
    const tables = (html.match(/<table\b/gi) || []).length;
    const flags: string[] = [];
    const base64 = html.match(/data:image\/[a-zA-Z0-9.+-]+;base64,[A-Za-z0-9+/=]+/g) || [];
    if (base64.length) {
        const size = base64.reduce((n, chunk) => n + utf8Bytes(chunk), 0);
        flags.push(`${base64.length} embedded base64 image${base64.length === 1 ? "" : "s"} add about ${Math.round(size / 1024)} KB. Host images instead.`);
    }
    const styles = html.match(/<style\b[^>]*>[\s\S]*?<\/style>/gi) || [];
    const styleBytes = styles.reduce((n, block) => n + utf8Bytes(block), 0);
    if (styleBytes > 8 * 1024) flags.push(`<style> blocks are about ${Math.round(styleBytes / 1024)} KB. Move unused CSS out and keep only what clients need.`);
    const comments = html.match(/<!--[\s\S]*?-->/g) || [];
    const commentBytes = comments.reduce((n, block) => n + utf8Bytes(block), 0);
    if (commentBytes > 1024) flags.push(`HTML comments add about ${Math.round(commentBytes / 1024)} KB.`);
    const collapsed = html.replace(/\s+/g, " ");
    const whitespace = utf8Bytes(html) - utf8Bytes(collapsed);
    if (whitespace > 4 * 1024) flags.push(`Whitespace and indentation add about ${Math.round(whitespace / 1024)} KB.`);
    if (bytes > LIMIT) flags.push("This HTML is over Gmail’s 102 KB clipping limit. Gmail will hide the rest of the message behind “View entire message”.");
    else if (!flags.length && bytes > WARN) flags.push("The file is close to Gmail’s clipping limit. Trim repeated inline styles and unused markup.");
    if (!html.trim()) flags.push("Paste HTML or upload an .html file to calculate size.");
    return { bytes, images, links, inlineStyles, tables, flags };
}

export default function EmailSizeChecker() {
    const [html, setHtml] = useState("");
    const report = useMemo(() => analyze(html), [html]);
    const kb = report.bytes / 1024;
    const pct = Math.min(100, (report.bytes / LIMIT) * 100);
    const status = !html.trim() ? "idle" : report.bytes > LIMIT ? "clip" : report.bytes > WARN ? "warn" : "safe";
    const label = status === "clip" ? "Clipped" : status === "warn" ? "Warning" : status === "safe" ? "Safe" : "Waiting for HTML";
    const color = status === "clip" ? "#dc2626" : status === "warn" ? "#f97316" : "#16a34a";

    const onFile = async (file?: File) => {
        if (!file) return;
        setHtml(await file.text());
    };

    return (
        <div className="container tool-shell">
            <div className="tool-panel">
                <h2>Paste HTML or upload a file</h2>
                <label className="tool-label" htmlFor="email-html">HTML email source</label>
                <textarea id="email-html" className="tool-textarea" value={html} onChange={(e) => setHtml(e.target.value)} placeholder="Paste the full HTML of the email, including head and body." />
                <label className="tool-label" htmlFor="email-file">Or upload an .html file</label>
                <input id="email-file" className="tool-file" type="file" accept=".html,.htm,text/html" onChange={(e) => onFile(e.target.files?.[0])} />
                <p className="tool-note">The check runs in your browser. Nothing is uploaded to MailStora.</p>
            </div>

            <div className="tool-panel" aria-live="polite">
                <h2>Gmail 102 KB result</h2>
                <p className={`tool-status ${status === "clip" ? "clip" : status === "warn" ? "warn" : "safe"}`}>{label}</p>
                <div className="tool-gauge" aria-hidden="true"><span style={{ width: `${html.trim() ? pct : 0}%`, background: color }} /></div>
                <p>{kb.toFixed(2)} KB of HTML · {report.bytes.toLocaleString()} UTF-8 bytes · limit 102 KB</p>
                <div className="tool-stats">
                    <div className="tool-stat"><strong>{report.images}</strong> images</div>
                    <div className="tool-stat"><strong>{report.links}</strong> links</div>
                    <div className="tool-stat"><strong>{report.inlineStyles}</strong> inline styles</div>
                    <div className="tool-stat"><strong>{report.tables}</strong> tables</div>
                </div>
                <ul className="tool-flags">
                    {report.flags.map((flag) => <li key={flag}>{flag}</li>)}
                </ul>
                <p className="tool-note">Gmail counts the HTML, not hosted image files. Read <Link href="/blog/gmail-clipping-102kb-limit/">why Gmail clips emails</Link> or get a lean template from <Link href="/html-email-template-development/">HTML email template development</Link>.</p>
            </div>
        </div>
    );
}
