"use client";

import { useState } from "react";
import Image from "next/image";

type Frame = { src: string; width: number; height: number };

type Props = {
    title: string;
    label: string;
    desktop?: string;
    mobile?: string;
    desktopSize?: { width: number; height: number };
    mobileSize?: { width: number; height: number };
    /** Desktop and mobile side by side on wide screens; tabs on small screens. */
    pair?: boolean;
};

function Window({ label, frame, alt, priority }: { label: string; frame: Frame; alt: string; priority?: boolean }) {
    return (
        <div className="pj-window" data-frame="desktop">
            <div className="pj-window-bar" aria-hidden="true"><i /><i /><i /><span>{label}</span></div>
            <div className="pj-window-body">
                <Image
                    src={frame.src}
                    alt={alt}
                    width={frame.width}
                    height={frame.height}
                    priority={priority}
                    loading={priority ? undefined : "lazy"}
                    sizes="(max-width: 979px) 92vw, 640px"
                />
            </div>
        </div>
    );
}

function Phone({ frame, alt }: { frame: Frame; alt: string }) {
    return (
        <div className="pj-phone" data-frame="mobile">
            <div className="pj-phone-notch" aria-hidden="true" />
            <div className="pj-phone-screen">
                <Image
                    src={frame.src}
                    alt={alt}
                    width={frame.width}
                    height={frame.height}
                    loading="lazy"
                    sizes="300px"
                />
            </div>
        </div>
    );
}

/** Desktop / Mobile preview of the email: a browser window or a phone frame. */
export default function PreviewTabs({ title, label, desktop, mobile, desktopSize, mobileSize, pair }: Props) {
    const [view, setView] = useState<"desktop" | "mobile">("desktop");
    const alt = `${title}, HTML email designed and coded by MailStora`;
    const deskFrame: Frame | undefined = desktop ? { src: desktop, width: desktopSize?.width || 1200, height: desktopSize?.height || 1600 } : undefined;
    // A missing mobile file is not replaced with the desktop image.
    const phoneFrame: Frame | undefined = mobile && mobile !== desktop ? { src: mobile, width: mobileSize?.width || 750, height: mobileSize?.height || 1600 } : undefined;

    if (pair && deskFrame && phoneFrame) {
        return (
            <div className="pj-preview is-pair" data-view={view}>
                <div className="pj-view-tabs" role="tablist" aria-label="Preview size">
                    {(["desktop", "mobile"] as const).map((v) => (
                        <button key={v} type="button" role="tab" aria-selected={view === v} className={view === v ? "is-active" : ""} onClick={() => setView(v)}>
                            {v === "desktop" ? "Desktop" : "Mobile"}
                        </button>
                    ))}
                </div>
                <div className="pj-frames">
                    <Window label={label} frame={deskFrame} alt={alt} priority />
                    <Phone frame={phoneFrame} alt={`${alt}, mobile view`} />
                </div>
                <p className="pj-preview-hint">Scroll inside each frame to read the full email.</p>
            </div>
        );
    }

    if (deskFrame && !phoneFrame) {
        return (
            <div className="pj-preview is-solo">
                <Window label={label} frame={deskFrame} alt={alt} priority />
                <p className="pj-preview-hint">Scroll inside the frame to see the whole image. A separate mobile render is not on file for this project.</p>
            </div>
        );
    }

    return (
        <div className="pj-preview">
            <div className="pj-view-tabs" role="tablist" aria-label="Preview size">
                {(["desktop", "mobile"] as const).map((v) => (
                    <button key={v} type="button" role="tab" aria-selected={view === v} aria-controls={`pj-view-${v}`} className={view === v ? "is-active" : ""} onClick={() => setView(v)}>
                        {v === "desktop" ? "Desktop" : "Mobile"}
                    </button>
                ))}
            </div>

            {view === "desktop" && deskFrame ? (
                <div id="pj-view-desktop" role="tabpanel">
                    <Window label={label} frame={deskFrame} alt={alt} priority />
                </div>
            ) : (
                phoneFrame && (
                    <div id="pj-view-mobile" role="tabpanel">
                        <Phone frame={phoneFrame} alt={`${alt}, mobile view`} />
                    </div>
                )
            )}
            <p className="pj-preview-hint">Scroll inside the frame to read the full email.</p>
        </div>
    );
}
