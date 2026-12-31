import { revalidatePath, revalidateTag } from "next/cache";
import { NextRequest, NextResponse } from "next/server";

const DEFAULT_PATHS = ["/blog/", "/sitemap.xml", "/rss.xml", "/llms.txt", "/llms-full.txt"];

export async function POST(request: NextRequest) {
    const secret = process.env.REVALIDATE_SECRET;
    const provided = request.headers.get("x-revalidate-secret") || "";
    if (!secret || provided !== secret) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    let paths: string[] = DEFAULT_PATHS;
    try {
        const body = await request.json();
        if (Array.isArray(body?.paths) && body.paths.length) {
            paths = [...new Set([...DEFAULT_PATHS, ...body.paths.map((p: unknown) => String(p))])];
        }
    } catch {
        // Empty body still refreshes the blog index surfaces.
    }

    revalidateTag("blog", "max");
    for (const path of paths) {
        revalidatePath(path);
    }

    return NextResponse.json({ revalidated: true, paths });
}
