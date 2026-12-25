<script lang="ts">
    import { formatDateTime } from "#lib";
    import { LzMeta } from "#lib/metadata.ts";
    import { Ba, Ia } from "../Links";
</script>

<section id="footer-panel" class="disable-padding">
    <section id="navigation">
        <nav>
            <div class="group">
                <h2>general stuff</h2>
                <a href="/">home</a>
                <a href="/profile">profile</a>
                <a href="/status">status</a>
            </div>
            <div class="group">
                <h2>projects</h2>
                <a href="/projects">projects</a>
                <!-- <a href="/tools">tools</a> -->
                <Ia href="/projects/videos" external>videos</Ia>
            </div>
            <div class="group">
                <h2>documents</h2>
                <a href="/docs">documents</a>
                <a href="/blog">blog</a>
            </div>
            <div class="group">
                <h2>meta</h2>
                <a href="/about">about</a>
                <a href="/contact">contact</a>
                <a href="/changelog">changelog</a>
                <a href="/privacy-policy">privacy policy</a>
                <a href="/credits">credits</a>
            </div>
        </nav>
    </section>

    <section class="enable-layout" id="bottom">
        <div class="enable-layout">
            <h1 class="logo">
                <span class="head">lapis-lanzuli</span>.<span class="tail">
                    dev
                </span>
            </h1>

            <p>
                a small website maintained by Lapis Lanzuli, including projects,
                showcases, documents, and more!
            </p>

            <p class="dim">
                <b>{LzMeta.version}</b> ⬩ last updated at
                <b>{formatDateTime(LzMeta.dates.lastUpdated)}</b>
                ⬩
                <Ia href={LzMeta.changelog}>view changelog</Ia>
            </p>
        </div>

        <hr />

        <div id="footer" class="enable-layout">
            <div id="connections">
                <!-- fake Ba element go brr -->
                <div class="-ba hoverable" title="username @lapis_lanzuli">
                    <img
                        src="/assets/icons/socials/discord.svg"
                        alt="Discord"
                    />
                </div>

                <Ba
                    href="https://www.reddit.com/user/lapislanzuli/"
                    external
                    class="hoverable"
                    title="username @lapislanzuli"
                >
                    <img src="/assets/icons/socials/reddit.svg" alt="Reddit" />
                </Ba>

                <Ba
                    href="https://github.com/lapis-lanzuli"
                    external
                    class="hoverable"
                    title="username lapis-lanzuli"
                >
                    <img src="/assets/icons/socials/github.svg" alt="GitHub" />
                </Ba>

                <Ba
                    href="https://steamcommunity.com/id/lapis-lanzuli/"
                    external
                    class="hoverable"
                    title="username lapis-lanzuli | account name Lanzoor13 (yes, it's pretty old)"
                >
                    <img src="/assets/icons/socials/steam.svg" alt="steam" />
                </Ba>

                <Ba
                    href="https://www.youtube.com/@lapis-lanzuli"
                    external
                    class="hoverable"
                    title="username @lapis-lanzuli"
                >
                    <img
                        src="/assets/icons/socials/youtube.svg"
                        alt="YouTube"
                    />
                </Ba>

                <Ba
                    href="mailto:mail@lapis-lanzuli.dev"
                    external
                    class="hoverable"
                    title="mail@lapis-lanzuli.dev | visit /contact for more details"
                >
                    <img src="/assets/icons/socials/email.svg" alt="Email" />
                </Ba>
            </div>

            <footer>
                {@html LzMeta.copyright}<br />
                <a href="/credits">credits</a> ⬩ made with <Ia
                    href="https://svelte.dev/docs/kit/introduction"
                    external
                >
                    SvelteKit
                </Ia> and ♡
            </footer>
        </div>
    </section>
</section>

<style lang="css">
    #footer-panel {
        z-index: 2147483647;
        padding: auto 10%;
        border-top: 3px solid var(--accent-strong-border);

        display: flex;
        flex-direction: column;
        align-items: flex-start;
        justify-content: flex-start;
        gap: 2%;

        font-family: "JetBrains Mono";
    }

    #footer-panel section {
        width: 100%;
    }

    #footer-panel #navigation {
        padding: 4em;
        border-bottom: 3px solid var(--accent-strong-border);
        background: var(--accent-strong-bg);
    }

    #footer-panel #navigation nav {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(10vw, 1fr));
        gap: 2em;
    }

    @media (max-width: 1200px) {
        #footer-panel #navigation nav {
            grid-template-columns: repeat(auto-fit, minmax(30vw, 1fr));
        }
    }

    #footer-panel #navigation nav .group {
        display: flex;
        flex-direction: column;
        align-items: flex-start;
        gap: 0.25em;
    }

    #footer-panel #navigation nav .group h2 {
        margin: 0.25em 0 0.5em 0;
        font-family: "JetBrains Mono";
        font-size: 1.1em;
        color: var(--accent-strong);
    }

    #footer-panel #bottom {
        background: var(--accent-strong-bg);
    }

    #footer-panel #connections {
        display: flex;
        flex-direction: row;
        align-items: center;
        margin: 0 2em;
        justify-content: flex-start;
        column-gap: 1rem;
        row-gap: 0.5rem;

        margin: 0;
    }

    #footer-panel :global(#connections .-ba) {
        display: flex;
        flex-direction: row;
        align-items: center;
        justify-content: center;

        opacity: 0.75;
        gap: 0.5em;
        transition: opacity 500ms ease;
    }

    #footer-panel :global(#connections .-ba img) {
        width: 2rem;
        height: 2rem;

        transition: 200ms ease;
    }

    #footer-panel :global(#connections .-ba:hover) {
        opacity: 1;
        text-decoration: none;
    }

    #footer-panel :global(#connections .-ba:hover img) {
        transform: translateY(-0.05rem);

        filter: drop-shadow(0 0.1rem 0 #aaa);
    }

    #footer-panel footer {
        font-size: 0.75em;
        opacity: 0.5;
    }
</style>
