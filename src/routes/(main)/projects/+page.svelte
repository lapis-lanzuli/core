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

    <h1>project map</h1>

    <div class="project-grid">
        <div class="row">
            <Ba class="pnode website prim" href="/">core</Ba>
            <Ba
                class="pnode website prim"
                href="https://archive.lapis-lanzuli.dev"
                external
            >
                core-archive
            </Ba>
            <div class="pnode null"></div>
            <div class="pnode null"></div>
            <div class="pnode null"></div>
            <div class="pnode null"></div>
            <div class="pnode null"></div>
            <div class="pnode null"></div>
            <div class="pnode null"></div>
            <div class="pnode service planned">???</div>
        </div>
        <div class="row">
            <Ba
                class="pnode website"
                href="https://yeet.lapis-lanzuli.dev"
                external
            >
                yeet
            </Ba>
            <Ba
                class="pnode website"
                href="https://lapis-lanzuli.github.io/inputbox"
                external
            >
                inputbox
            </Ba>
            <div class="pnode null"></div>
            <div class="pnode null"></div>
            <div class="pnode null"></div>
            <div class="pnode null"></div>
            <div class="pnode null"></div>
            <div class="pnode null"></div>
            <div class="pnode null"></div>
            <div class="pnode null"></div>
        </div>
        <div class="row">
            <div class="pnode misc null"></div>
        </div>
        <div class="row">
            <Ba
                class="pnode hlv"
                href="https://github.com/lapis-lanzuli/kagipass"
                external
            >
                kagipass
            </Ba>
            <Ba
                class="pnode hlv"
                href="https://github.com/lapis-lanzuli/lzdropsync"
                external
            >
                lzdropsync
            </Ba>
            <div class="pnode hlv null"></div>
            <div class="pnode hlv null"></div>
            <div class="pnode hlv null"></div>
            <div class="pnode llv null"></div>
            <div class="pnode llv null"></div>
            <div class="pnode llv null"></div>
            <Ba
                class="pnode llv"
                href="https://github.com/lapis-lanzuli/inCremental"
                external
            >
                inCremental
            </Ba>
            <div class="pnode llv planned prim">???</div>
        </div>
        <div class="row">
            <Ba
                class="pnode hlv dis"
                href="https://github.com/lapis-lanzuli/BHOJ"
                external
            >
                BHOJ
            </Ba>
            <div class="pnode hlv null"></div>
            <div class="pnode hlv null"></div>
            <div class="pnode hlv null"></div>
            <div class="pnode hlv null"></div>
            <div class="pnode llv null"></div>
            <div class="pnode llv null"></div>
            <div class="pnode llv null"></div>
            <div class="pnode llv null"></div>
            <div class="pnode llv null"></div>
        </div>
        <div class="row">
            <div class="pnode misc null"></div>
        </div>
        <div class="row">
            <Ba
                class="pnode misc"
                href="https://github.com/lapis-lanzuli/lzcolors"
                external
            >
                lzcolors
            </Ba>
            <Ba
                class="pnode misc"
                href="https://github.com/lapis-lanzuli/lzgrubtheme"
                external
            >
                lzgrubtheme
            </Ba>
            <div class="pnode misc null"></div>
            <div class="pnode misc null"></div>
            <div class="pnode misc null"></div>
            <div class="pnode misc null"></div>
            <div class="pnode misc null"></div>
            <div class="pnode misc null"></div>
            <div class="pnode misc null"></div>
            <div class="pnode misc null"></div>
        </div>
    </div>

    <details class="collapsible">
        <summary> legend </summary>

        <section class="content">
            <p>each project is represented as a single node.</p>

            <h2>node colors</h2>

            <div class="demo">
                <div class="pnode website">website</div>
                <div class="pnode service">service</div>
                <div class="pnode hlv">high-level</div>
                <div class="pnode llv">low-level</div>
                <div class="pnode misc">misc</div>
            </div>

            <h2>node styles</h2>

            <div class="demo">
                <div class="pnode misc">normal</div>
                <div class="pnode misc dis">dead</div>
                <div class="pnode misc prim">important</div>
                <div class="pnode misc planned">???</div>
            </div>

            <ul>
                <li>
                    <b>normal</b> - an ordinary project which is being actively maintained.
                </li>
                <li>
                    <b>dead</b> - a less significant project which was either discontinued
                    or archived.
                </li>
                <li>
                    <b>important</b> - a significant project.
                </li>
                <li>
                    <b>???</b> - a planned project.
                    <i>it's probably coming soon... {">:3"}</i>
                </li>
            </ul>
        </section>
    </details>
</section>

<style lang="css">
    #container {
        display: flex;
        flex-direction: column;
        border: 2px solid var(--accent-d50);

        width: 100%;
    }

    .project {
        display: flex;
        flex-direction: column;
        align-items: flex-start;
        gap: 1em;

        padding: 2em;

        background: var(--accent-d10);
        border-bottom: 2px solid var(--accent-d50);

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
        text-decoration: underline;
        text-decoration-style: dotted;

        color: white;
        text-decoration-color: var(--bright-purple);
    }

    .project :global(.-ba h1):hover {
        color: var(--bright-purple);
        text-decoration-color: var(--purple);
    }

    .project-grid {
        background: black;

        display: flex;
        flex-shrink: 0;
        flex-direction: column;
        gap: 1rem;

        padding: 5rem;

        overflow-x: auto;

        border: 0.2rem solid white;
        box-shadow: inset 0 0 5rem rgba(255, 255, 255, 0.25);

        background:
            radial-gradient(circle, rgba(0, 30, 255, 0.07), transparent 60%),
            radial-gradient(circle, rgba(48, 210, 255, 0.06), transparent 55%);

        background-size:
            200% 200%,
            180% 180%;

        background-position:
            0% 0%,
            100% 100%;

        animation: Background404 20s ease-in-out infinite;
    }

    .project-grid > .row {
        display: flex;
        flex-shrink: 0;
        flex-direction: row;

        gap: 1rem;
        padding: 0;
    }

    :global(.pnode) {
        display: flex;
        flex-shrink: 0;
        flex-direction: row;

        align-items: center;
        justify-content: center;
        white-space: nowrap;

        width: 7rem;
        height: 7rem;

        background: #111;
        border: 0.2rem solid #777;
        border-style: outset;
        border-radius: 2763rem;

        transition: 200ms ease;
        font-size: 0.75rem;
        user-select: none;
    }

    :global(.pnode):hover {
        transform: scale(1.05);
    }

    :global(.pnode.website) {
        background: var(--accent-d10);
        border-color: var(--accent-d60);
        box-shadow: 0 0 2rem var(--accent-d30);
        color: var(--accent-95);
    }
    :global(.pnode.website):hover {
        background: var(--accent-d20);
    }

    :global(.pnode.website) {
        background: var(--accent-d10);
        border-color: var(--accent-d60);
        box-shadow: 0 0 2rem var(--accent-d30);
        color: var(--accent-95);
    }
    :global(.pnode.website):hover {
        background: var(--accent-d20);
    }

    :global(.pnode.hlv) {
        background: hsl(220, 50%, 10%);
        border-color: hsl(220, 50%, 60%);
        box-shadow: 0 0 2rem hsl(220, 50%, 30%);
        color: hsl(220, 100%, 95%);
    }
    :global(.pnode.hlv):hover {
        background: hsl(220, 50%, 20%);
    }

    :global(.pnode.llv) {
        background: hsl(300, 50%, 10%);
        border-color: hsl(300, 50%, 60%);
        box-shadow: 0 0 2rem hsl(300, 50%, 30%);
        color: hsl(300, 100%, 95%);
    }
    :global(.pnode.llv):hover {
        background: hsl(300, 50%, 20%);
    }

    :global(.pnode.service) {
        background: hsl(30, 50%, 10%);
        border-color: hsl(30, 50%, 60%);
        box-shadow: 0 0 2rem hsl(30, 50%, 30%);
        color: hsl(30, 100%, 95%);
    }
    :global(.pnode.service):hover {
        background: hsl(30, 50%, 20%);
    }

    :global(.pnode.misc) {
        background: hsl(0, 0%, 10%);
        border-color: hsl(0, 0%, 60%);
        box-shadow: 0 0 2rem hsl(0, 0%, 30%);
        color: hsl(0, 0%, 95%);
    }
    :global(.pnode.misc):hover {
        background: hsl(0, 0%, 20%);
    }

    :global(.pnode.dis) {
        border-style: dotted;
        opacity: 0.5;
    }
    :global(.pnode.null) {
        opacity: 0;
    }
    :global(.pnode.planned) {
        opacity: 0.5;
    }

    :global(.pnode.prim) {
        border-style: solid;
        font-weight: 600;
    }

    .demo {
        display: flex;
        flex-direction: row;
        gap: 1rem;
        flex-wrap: wrap;

        margin: 1rem;
    }
</style>
