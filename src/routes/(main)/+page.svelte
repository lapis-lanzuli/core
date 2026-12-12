<script lang="ts">
    import { Ba, Ia } from "#lib/components/Links/index.js";
    import Meta from "#lib/components/Meta.svelte";
    import type { LzMetadata } from "#lib/metadata.js";

    export const metadata: LzMetadata = {
        title: "welcome!",
        description:
            "a small website maintained by Lapis Lanzuli, including projects, showcases, documents, and more!",
        useEl: false,
    };
</script>

<section id="intro">
    <Meta {metadata} />

    <h1 class="logo">
        <span class="head">lapis-lanzuli</span><span>.</span><span class="tail">
            dev
        </span>
    </h1>

    <p class="adaptive-text-shadow tags">
        <span class="col black">//</span>
        <span class="col purple"> profile </span>
        <span class="col black">//</span>
        <span
            class="col blue"
            title="yes, this is a blue archive reference. how did you know?"
        >
            archive
        </span>
        <span class="col black">//</span>
        <span class="col cyan"> projects </span>
        <span class="col black">//</span>
        <span class="col green"> showcases </span>
        <span class="col black">//</span>
    </p>

    <hr />

    <p>
        <b>hello!</b>
    </p>

    <p>
        <b>
            my name is <span class="col bright purple">Lapis Lanzuli</span>!
        </b>
        i'm just a random student from korea who is obsessed with
        <span class="col green">programming</span>,
        <span class="col yellow">science</span>,
        <span class="col orange">languages</span> and
        <Ia href="/profile#interests">more</Ia>, nothing much. i started making
        this website in
        <span class="col bright cyan">early 2026</span> as a little project
        since i wanted a corner where people can find information about me.
        <b>
            this website just contains my projects and whatever my brain decided
            it was a good idea.
        </b>
    </p>

    <p>
        that said, i hope you enjoy your time here.<br />

        <b>
            make yourself at home and
            <span class="col bright purple">have fun!</span>
        </b>
    </p>

    <hr />

    <div id="buttons">
        <Ba href="/profile"><button class="profile">profile</button></Ba>
        <Ba href="/projects"><button class="projects">projects</button></Ba>
    </div>
</section>

<style lang="css">
    #intro {
        background: rgb(17, 0, 26);
        padding-left: 10vw;
        padding-right: 10vw;
    }

    #intro .logo {
        font-size: 3rem;
    }

    #intro .logo::after {
        position: absolute;
        left: auto;
        content: "_";
        animation: cursorBlink 1s none infinite;
    }

    @keyframes cursorBlink {
        0% {
            opacity: 0%;
        }

        50% {
            opacity: 100%;
        }

        100% {
            opacity: 0%;
        }
    }

    #intro #buttons {
        display: flex;
        flex-direction: row;
        gap: 1em;
    }

    #intro button {
        background: transparent;
        border: 3px solid white;
        color: white;
        padding: 0.5em 1.5em;

        transition: 200ms ease;
    }

    #intro button.profile {
        background: white;
        color: #111;
    }

    #intro button.profile:hover {
        background: transparent;
        color: rgb(223, 242, 255);
        text-shadow: 0 0 20px var(--bright-blue);

        border-color: var(--dark-blue);

        box-shadow:
            inset 0 0 20px var(--dark-blue),
            -10px -10px 20px var(--dark-cyan),
            10px 10px 20px var(--dark-purple);
    }

    #intro button.projects {
        color: white;
        text-shadow: 0 0 20px rgba(255, 255, 255, 0.5);
        border-color: rgba(255, 255, 255, 0.75);
    }

    #intro button.projects:hover {
        background: black;
        color: rgb(235, 202, 255);
        text-shadow: 0 0 20px var(--dark-purple);
        box-shadow:
            inset 0 0 10px var(--dark-purple),
            0 10px 20px var(--dark-purple);
        border-color: var(--dark-purple);
    }

    @media (max-width: 1200px) {
        #intro {
            padding-left: 5vw;
            padding-right: 5vw;
        }

        #intro .tags {
            font-size: 0.85em;
        }
    }
</style>
