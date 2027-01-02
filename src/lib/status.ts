export type LzStatus = {
    time: Date;
    message: string;
};

export const LzStatusList: LzStatus[] = [
    {
        time: new Date("2027-01-02T09:12+09:00"),
        message: "new year same me :)",
    },
    {
        time: new Date("2026-12-30T21:42+09:00"),
        message: "hpappep nieuw yiehr :D",
    },
    {
        time: new Date("2026-12-29T21:30:00+09:00"),
        message: "when you C it, you will C it.",
    },
    {
        time: new Date("2026-12-26T18:30:00+09:00"),
        message: "I NOW OWN HSL HUE 272!!!!",
    },
    {
        time: new Date("2026-12-23T12:14:00+09:00"),
        message: "remember to pnpm audit",
    },
    {
        time: new Date("2026-12-20T14:54:00+09:00"),
        message: "'isstderratty'",
    },
    {
        time: new Date("2026-12-19T17:12:00+09:00"),
        message:
            "the word 'regex' does not belong in the same sentence as 'lexer'.",
    },
    {
        time: new Date("2026-12-16T20:36:00+09:00"),
        message: "🎵 we're gonna build a parser 🎵",
    },
    {
        time: new Date("2026-12-16T20:29:00+09:00"),
        message: "henlo",
    },
];

export const LzCurrentStatus = LzStatusList[0];
