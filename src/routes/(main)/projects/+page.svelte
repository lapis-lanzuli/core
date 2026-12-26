<script lang="ts">
    import Note from "#lib/components/IconBlocks/Note.svelte";
    import { Ba } from "#lib/components/Links/index.js";
    import Meta from "#lib/components/Meta.svelte";
    import type { LzMetadata } from "#lib/metadata.js";

    export const metadata: LzMetadata = {
        title: "projects",
        description: "a showcase of the projects that i've been working on.",
    };
</script>

<section id="projects">
    <Meta {metadata} />

    <p>here are some projects that i've been working on.</p>

    <blockquote>
        <p>
            <Note />
        </p>

        <p>
            <b>
                the reason why you don't see many projects here is because i've
                been working on this very website for a very long time.
            </b>

            i do plan to return to actual project creation in around
            <b>january 2027</b>.
        </p>
    </blockquote>

    <div id="container">
        <div class="project">
            <Ba href="/">
                <h1>core</h1>
            </Ba>

            <p>source code for lapis-lanzuli.dev</p>

            <div class="tags">
                <div class="tag">website</div>
                <div class="tag">svelte</div>
            </div>
        </div>

        <div class="project">
            <Ba href="https://archive.lapis-lanzuli.dev" external>
                <h1>core-archive</h1>
            </Ba>

            <p>
                an archive / alternative website containing projects and works
                that do not belong to the main website
            </p>

            <div class="tags">
                <div class="tag">website</div>
                <div class="tag">svelte</div>
            </div>
        </div>

        <div class="project">
            <Ba href="https://github.com/lapis-lanzuli/kagipass" external>
                <h1>kagipass</h1>
            </Ba>

            <p>
                generate deterministic, strong passwords using the kagipass
                algorithm
            </p>

            <div class="tags">
                <div class="tag">cli</div>
                <div class="tag">python</div>
            </div>
        </div>

        <div class="project">
            <Ba href="https://github.com/lapis-lanzuli/lzdropsync" external>
                <h1>lzdropsync</h1>
            </Ba>

            <p>
                an audio player CLI that syncs specific moments in audio to a
                precise timestamp
            </p>

            <div class="tags">
                <div class="tag">cli</div>
                <div class="tag">python</div>
            </div>
        </div>

        <div class="project">
            <Ba href="https://incremental-wiki.lapis-lanzuli.dev" external>
                <h1>inCremental</h1>
            </Ba>

            <p>a short incremental game written in C</p>

            <div class="tags">
                <div class="tag">game</div>
                <div class="tag">incremental</div>
            </div>
        </div>

        <div class="project">
            <Ba href="https://github.com/lapis-lanzuli/lzgrubtheme" external>
                <h1>lzgrubtheme</h1>
            </Ba>

            <p>funni grub theme thingamabob</p>

            <div class="tags">
                <div class="tag">misc</div>
                <div class="tag">theme</div>
            </div>
        </div>

        <div class="project">
            <Ba href="https://github.com/lapis-lanzuli/BHOJ" external>
                <h1>BHOJ <span class="dim">(Bro Had One Job)</span></h1>
            </Ba>

            <p>an esoteric programming language compiler written in python</p>

            <div class="tags">
                <div class="tag">misc</div>
                <div class="tag">cli</div>
                <div class="tag">lang</div>
            </div>
        </div>

        <div class="project">
            <Ba href="https://github.com/lapis-lanzuli/lzcolors" external>
                <h1>lzcolors</h1>
            </Ba>

            <p>a repository containing all of my colors</p>

            <div class="tags">
                <div class="tag">misc</div>
                <div class="tag">theme</div>
            </div>
        </div>
    </div>
</section>

<style lang="css">
    :root {
        --border: 3px solid #333;
    }

    #container {
        display: flex;
        flex-direction: column;
        border: var(--border);

        width: 100%;
    }

    .project {
        display: flex;
        flex-direction: column;
        align-items: flex-start;
        gap: 1em;

        padding: 2em;

        background: black;
        border-bottom: var(--border);

        transition: 500ms ease;

        position: relative;
        overflow: hidden;
    }

    .project:last-of-type {
        border-bottom: none;
    }

    .project h1 {
        font-size: 1.5rem;
    }

    .project .tags {
        display: flex;
        flex-wrap: wrap;
        gap: 1rem;
        font-size: 0.8rem;
    }

    .project .tags .tag {
        padding: 0.25rem 1rem;
        border-radius: 2147483647px;
        user-select: none;

        border: 2px solid var(--accent-80);
        color: var(--accent-90);
        background: var(--accent-5);
    }

    .project .tags .tag:hover {
        cursor: pointer;
        background: var(--accent-20);
    }

    .project :global(.-ba h1) {
        color: white;
    }

    .project :global(.-ba h1):hover {
        text-decoration: underline;
        text-decoration-style: dotted;

        color: var(--bright-purple);
        text-decoration-color: var(--purple);
    }
</style>
