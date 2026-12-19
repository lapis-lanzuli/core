export type LzStatus = {
    time: Date;
    message: string;
};

export const LzStatusList: LzStatus[] = [
    {
        time: new Date("2026-12-19T17:12:00+09:00"),
        message:
            "the word 'regex' does not belong in the same sentence as 'lexer'.",
    },
    {
        time: new Date("2026-12-16T20:36:00+09:00"),
        message: "🎵 we're gonna build a parser 🎵",
    },
];

export const LzCurrentStatus = LzStatusList[0];
