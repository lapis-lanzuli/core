<script lang="ts">
    import "../../app.css";

    import { onMount } from "svelte";

    import TopPanel from "#lib/components/Panels/TopPanel.svelte";
    import FooterPanel from "#lib/components/Panels/FooterPanel.svelte";
    import NavigationPanel from "#lib/components/Overlays/NavigationPanel.svelte";

    import { handleEscape } from "#lib/overlays.svelte.js";

    import Konami from "#lib/components/EasterEggs/Konami.svelte";

    import { cleanupOldData } from "#lib/cleanup.js";
    import { Ia } from "#lib/components/Links/index.ts";
    import { randInt } from "#lib";

    let { children } = $props();

    let hydrated = $state(false);

    onMount(() => {
        hydrated = true;

        cleanupOldData();

        const listener = handleEscape();

        document.addEventListener("keydown", listener);

        return () => {
            document.removeEventListener("keydown", listener);
        };
    });
</script>

<svelte:head>
    <link rel="icon" type="image/png" href="/assets/iris.png" />
</svelte:head>

<TopPanel />

{#if !hydrated}
    <div id="hydration">
        <h1>please wait...</h1>

        <p>
            this website is currently loading... this probably shouldn't take
            more than a second!<br />
            in case this message persists, please try again in a few minutes, or
            <Ia href="/contact">get in touch</Ia> with the details.
        </p>
    </div>
{/if}

<main>
    {@render children()}
</main>

<FooterPanel />

<NavigationPanel />

<Konami />

<style>
    #hydration {
        position: fixed;
        inset: 0;

        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 2rem;

        width: 100%;
        min-height: 100vh;
        text-align: center;

        z-index: 3000000000;

        background:
            radial-gradient(
                ellipse at 50% 45%,
                rgba(30, 20, 80, 0.25),
                transparent 65%
            ),
            radial-gradient(
                ellipse at 15% 20%,
                rgba(0, 100, 140, 0.1),
                transparent 55%
            ),
            radial-gradient(
                ellipse at 85% 80%,
                rgba(100, 20, 120, 0.1),
                transparent 55%
            ),
            #050509;

        box-shadow: inset 0 0 200px rgba(255, 255, 255, 0.25);
    }

    #hydration::after {
        content: "";
        position: absolute;
        inset: -20%;
        z-index: -1;
        pointer-events: none;

        background:
            radial-gradient(
                ellipse at 30% 60%,
                rgba(0, 100, 180, 0.01),
                transparent 45%
            ),
            radial-gradient(
                ellipse at 70% 30%,
                rgba(130, 40, 180, 0.01),
                transparent 45%
            );

        filter: blur(40px);
    }
</style>
