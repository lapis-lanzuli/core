<script lang="ts">
    import { Ia } from "#lib/components/Links/index.ts";
    import Meta from "#lib/components/Meta.svelte";
    import { changelogMetadata } from "../metadata";
</script>

<section>
    <Meta metadata={changelogMetadata["v26-30-0"]} />

    <p>
        hey everyone! <b>welcome to the final update of 2026.</b>
    </p>

    <ul>
        <li>
            <span class="col bright yellow">~</span>
            <b>improved the hydration screen.</b> now, instead of it being a boring
            old loading screen, it displays a better background and some easter eggs.
        </li>
        <li>
            <span class="col bright yellow">~</span>
            <b>reworked the following pages:</b>
            <ul>
                <li>the homepage.</li>
                <li>the profile page.</li>
                <li>the about page.</li>
                <li>the blog page.</li>
                <li>the credits page.</li>
                <li>the changelog page.</li>
                <li>the domains page.</li>
            </ul>
        </li>
    </ul>
</section>
