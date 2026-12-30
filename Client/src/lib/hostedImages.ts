// Self-hosted copies of images that used to load from i.ibb.co.
// Keys are the ImgBB filenames. Dimensions are the intrinsic pixel size.

const HOSTED: Record<string, { w: number; h: number }> = {
    "03448b48b881.jpg": { w: 363, h: 1280 },
    "060063c4730f.png": { w: 720, h: 1641 },
    "1a461a0a0e47.png": { w: 923, h: 213 },
    "1f5fe7fb5422.png": { w: 600, h: 2346 },
    "266be2be8bb2.png": { w: 1200, h: 327 },
    "3f3d52bd7ad0.png": { w: 350, h: 512 },
    "4c4926408f03.png": { w: 1200, h: 6600 },
    "525dd88c7bde.png": { w: 356, h: 1058 },
    "5312e73ad12d.png": { w: 420, h: 211 },
    "5cb5770eae9e.png": { w: 908, h: 670 },
    "5fa80f379083.png": { w: 1667, h: 5145 },
    "86f2a3c4faa5.png": { w: 600, h: 434 },
    "9ae4d7aa00b2.png": { w: 2054, h: 820 },
    "9d78ad0059b7.png": { w: 1200, h: 1722 },
    "aa450a35d879.png": { w: 1600, h: 780 },
    "b1db1a032cf8.png": { w: 302, h: 78 },
    "b42d8ad4fadd.png": { w: 600, h: 1249 },
    "bdd1c4de9b79.png": { w: 350, h: 98 },
    "cf5ee0d10dde.png": { w: 1200, h: 584 },
    "e460bb46abd9.png": { w: 1294, h: 674 },
    "efccc46f73e5.png": { w: 1200, h: 660 },
    "f6f715ee6bbe.png": { w: 720, h: 7584 },
    "fa4abaa9b223.png": { w: 1966, h: 1258 },
};

export type HostedMedia = { src: string; width?: number; height?: number };

/** Rewrite a known ImgBB URL to the file in /public. Other URLs pass through. */
export function hostedMedia(url?: string): HostedMedia {
    if (!url) return { src: "" };
    const file = url.match(/(?:i\.ibb\.co\/[^/?#]+|\/images\/portfolio\/hosted)\/([^/?#]+)/)?.[1];
    const meta = file ? HOSTED[file] : undefined;
    if (!meta || !file) return { src: url };
    return { src: `/images/portfolio/hosted/${file}`, width: meta.w, height: meta.h };
}

export function hostedSrc(url?: string) {
    return hostedMedia(url).src;
}

/** Replace known ImgBB URLs inside a longer string, and the leftover "40+ email clients" line. */
export function rewriteHostedText(value: string) {
    return value
        .replace(/https?:\/\/i\.ibb\.co\/[^/\s"'<>]+\/([^/\s"'<>?#]+)/g, (full, file) => {
            const name = decodeURIComponent(file);
            return HOSTED[name] ? `/images/portfolio/hosted/${name}` : full;
        })
        .replace(/40\+ email clients/gi, "50+ email clients");
}
