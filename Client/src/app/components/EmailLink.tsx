import type { ReactNode } from "react";

/** Public contact address. Do not replace this with a different mailbox. */
export const PUBLIC_EMAIL = "rashedulmr@gmail.com";

/**
 * Cloudflare Email Address Obfuscation rewrites mailto links before React hydrates,
 * which causes a hydration mismatch and hides the address. These comments turn that off
 * for the enclosed markup so the real mailto stays in the HTML.
 */
export function EmailOff({ children }: { children: ReactNode }) {
    return (
        <>
            <span style={{ display: "contents" }} dangerouslySetInnerHTML={{ __html: "<!--email_off-->" }} />
            {children}
            <span style={{ display: "contents" }} dangerouslySetInnerHTML={{ __html: "<!--email_on-->" }} />
        </>
    );
}

export default function EmailLink({ className }: { className?: string }) {
    return (
        <EmailOff>
            <a className={className} href={`mailto:${PUBLIC_EMAIL}`}>
                {PUBLIC_EMAIL}
            </a>
        </EmailOff>
    );
}
