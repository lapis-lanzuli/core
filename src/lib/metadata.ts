export type LzMetadata = {
    title: string;
    titlePad?: boolean;
    description?: string;

    ogType?: string;
    themeColor?: string;
    dates?: {
        lastUpdated?: string | Date;
        released?: string | Date;
        published?: string | Date;
    };

    version?: string;
    tags?: string[];

    useEl?: boolean;
};

export type LzMetaMetadata = {
    changelog?: string;
};

export const descPlaceholder =
    "no description has been provided for this page!";

export const LzMeta = {
    title: "lapis-lanzuli.dev",
    dates: {
        lastUpdated: new Date("2027-01-02T20:58:00+09:00"),
        released: new Date("2026-02-08T09:30:00+09:00"),
    },
    version: "v27.0.0",
    changelog: "/changelog/v27-0-0",
    copyright: "<b>© 2026-2027 Lapis Lanzuli</b> ⬩ do not redistribute.",
};
