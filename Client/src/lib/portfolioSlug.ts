/** Old portfolio slug (typo) → the slug stored in the API until the database is renamed. */
export const PORTFOLIO_SLUG_ALIASES: Record<string, string> = {
    "investment-programs-passport-legacy": "investment-programes-passport-legacy",
};

export function canonicalPortfolioSlug(slug: string) {
    if (slug === "investment-programes-passport-legacy") return "investment-programs-passport-legacy";
    return slug;
}

/** "Programes" was a typo in the Passport Legacy project title. */
export function portfolioDisplayTitle(title: string) {
    return title.replace(/Programes/g, "Programs");
}
