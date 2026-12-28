<script lang="ts">
    import Redirects from "#lib/components/Information/Redirects.svelte";
    import { Ia } from "#lib/components/Links/index.ts";
    import Meta from "#lib/components/Meta.svelte";
    import type { LzMetadata } from "#lib/metadata.js";

    export const metadata: LzMetadata = {
        title: "testing",
        description: "testing... testing... testing...",
    };
</script>

<section>
    <Meta {metadata} />

    <p>
        welcome! this is sort of a museum of test pages that i occasionally use
        to test styles and just see how everything looks.
    </p>

    <ul>
        <li>
            <Ia href="/test/blockquotes">/test/blockquotes</Ia>
        </li>
        <li>
            <Ia href="/test/colors">/test/colors</Ia>
        </li>
        <li>
            <Ia href="/test/glitch">/test/glitch</Ia>
        </li>
        <li>
            <Ia href="/test/headings">/test/headings</Ia>
        </li>
        <li>
            <Ia href="/test/weird-mouse-effect">/test/weird-mouse-effect</Ia>
        </li>
    </ul>
</section>
