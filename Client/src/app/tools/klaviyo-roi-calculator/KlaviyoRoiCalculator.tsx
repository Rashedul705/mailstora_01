"use client";

import { useMemo, useState } from "react";
import Link from "next/link";

const SPLIT = [
    { key: "welcome", label: "Welcome series", share: 0.18 },
    { key: "cart", label: "Abandoned cart", share: 0.28 },
    { key: "browse", label: "Browse abandonment", share: 0.1 },
    { key: "post", label: "Post-purchase / win-back", share: 0.16 },
    { key: "campaigns", label: "Campaigns", share: 0.28 },
] as const;

function money(n: number) {
    return n.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
}

export default function KlaviyoRoiCalculator() {
    const [revenue, setRevenue] = useState(80000);
    const [listSize, setListSize] = useState(12000);
    const [visitors, setVisitors] = useState(40000);
    const [signupRate, setSignupRate] = useState(3);
    const [aov, setAov] = useState(75);
    const [emailPct, setEmailPct] = useState(18);
    const [useVisitors, setUseVisitors] = useState(false);

    const result = useMemo(() => {
        const impliedList = useVisitors ? Math.round(visitors * (signupRate / 100) * 6) : listSize;
        const currentEmail = revenue * (emailPct / 100);
        // Benchmark: healthy ecommerce email often lands around 25–35% of store revenue.
        const benchmarkPct = impliedList < 3000 ? 0.22 : impliedList < 15000 ? 0.28 : 0.32;
        const benchmarkEmail = revenue * benchmarkPct;
        const opportunity = Math.max(0, benchmarkEmail - currentEmail);
        const target = Math.max(currentEmail, benchmarkEmail);
        return {
            impliedList,
            currentEmail,
            benchmarkPct,
            benchmarkEmail,
            opportunity,
            annual: opportunity * 12,
            rows: SPLIT.map((row) => ({ ...row, value: target * row.share })),
            orders: aov > 0 ? opportunity / aov : 0,
        };
    }, [revenue, listSize, visitors, signupRate, aov, emailPct, useVisitors]);

    return (
        <div className="container tool-shell">
            <div className="tool-panel">
                <h2>Store inputs</h2>
                <label className="tool-label" htmlFor="rev">Monthly Shopify store revenue ({money(revenue)})</label>
                <input id="rev" className="tool-range" type="range" min={5000} max={500000} step={1000} value={revenue} onChange={(e) => setRevenue(Number(e.target.value))} />
                <label className="tool-label">
                    <input type="checkbox" checked={useVisitors} onChange={(e) => setUseVisitors(e.target.checked)} /> Estimate list size from visitors and popup signup rate
                </label>
                {useVisitors ? (
                    <>
                        <label className="tool-label" htmlFor="vis">Monthly visitors ({visitors.toLocaleString()})</label>
                        <input id="vis" className="tool-range" type="range" min={2000} max={300000} step={1000} value={visitors} onChange={(e) => setVisitors(Number(e.target.value))} />
                        <label className="tool-label" htmlFor="rate">Popup signup rate ({signupRate}%)</label>
                        <input id="rate" className="tool-range" type="range" min={0.5} max={12} step={0.1} value={signupRate} onChange={(e) => setSignupRate(Number(e.target.value))} />
                    </>
                ) : (
                    <>
                        <label className="tool-label" htmlFor="list">Email list size ({listSize.toLocaleString()})</label>
                        <input id="list" className="tool-range" type="range" min={500} max={200000} step={100} value={listSize} onChange={(e) => setListSize(Number(e.target.value))} />
                    </>
                )}
                <label className="tool-label" htmlFor="aov">Average order value ({money(aov)})</label>
                <input id="aov" className="tool-range" type="range" min={15} max={400} step={1} value={aov} onChange={(e) => setAov(Number(e.target.value))} />
                <label className="tool-label" htmlFor="pct">Current email revenue share ({emailPct}%)</label>
                <input id="pct" className="tool-range" type="range" min={0} max={50} step={1} value={emailPct} onChange={(e) => setEmailPct(Number(e.target.value))} />
                <p className="tool-note">Benchmarks are planning ranges, not a promise. MailStora pricing is a custom quote.</p>
            </div>

            <div className="tool-panel" aria-live="polite">
                <h2>Estimated email revenue opportunity</h2>
                <div className="tool-stats">
                    <div className="tool-stat"><strong>{money(result.currentEmail)}</strong> current monthly email revenue</div>
                    <div className="tool-stat"><strong>{money(result.benchmarkEmail)}</strong> benchmark monthly email revenue</div>
                    <div className="tool-stat"><strong>{money(result.opportunity)}</strong> monthly opportunity</div>
                    <div className="tool-stat"><strong>{money(result.annual)}</strong> annual opportunity</div>
                </div>
                <p className="tool-note">List used: {result.impliedList.toLocaleString()} profiles. Benchmark share: {(result.benchmarkPct * 100).toFixed(0)}%. About {result.orders.toFixed(0)} extra orders a month at the current AOV if the gap closed.</p>
                <table className="tool-split">
                    <thead><tr><th>Channel</th><th>Benchmark share of email revenue</th><th>Estimated monthly revenue</th></tr></thead>
                    <tbody>
                        {result.rows.map((row) => (
                            <tr key={row.key}><td>{row.label}</td><td>{Math.round(row.share * 100)}%</td><td>{money(row.value)}</td></tr>
                        ))}
                    </tbody>
                </table>
                <p className="tool-note">Use the split to see which flows are usually worth building first. Then review <Link href="/klaviyo-flow-setup/">Klaviyo flow setup</Link> or a <Link href="/klaviyo-account-audit/">Klaviyo account audit</Link>.</p>
            </div>
        </div>
    );
}
