import { IMenuItem } from "@/types";
import { featureGroups, featureShowcase } from "@/data/featureShowcase";

export const menuItems: IMenuItem[] = [
    {
        text: "Features",
        url: "/features",
        // Every feature page, grouped (featureShowcase.ts is the one list).
        groups: featureGroups.map((g) => ({
            title: g.title,
            items: g.slugs.map((slug) => ({ text: featureShowcase[slug].name, url: `/features/${slug}` })),
        })),
    },
    {
        text: "Pricing",
        url: "/#pricing"
    },
    {
        text: "About",
        url: "/about"
    },
    {
        text: "Docs",
        url: "/docs"
    },
    {
        text: "Contact",
        url: "/contact"
    }
];