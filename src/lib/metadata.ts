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
        lastUpdated: new Date("2026-12-20T15:49:00+09:00"),
        released: new Date("2026-02-08T09:30:00+09:00"),
    },
    version: "v26.30.1",
    changelog: "/changelog/v26-30-1",
    copyright: "<b>© 2026-2027 Lapis Lanzuli</b> ⬩ do not redistribute.",
};
