<script lang="ts">
    import { Ia } from "#lib/components/Links/index.ts";
    import Meta from "#lib/components/Meta.svelte";
    import { changelogMetadata } from "../metadata";
</script>

<section>
    <Meta metadata={changelogMetadata["v26-30-0"]} />

    <p>
        <b>welcome to the last update of 2026!</b> after 2027 begins, i plan to focus
        more on my other projects.
    </p>

    <ul class="spacious">
        <li>
            <span class="col bright green">+</span>
            <b>added an obsidian vault.</b> this vault just contains some notes
            that i take about this website, and thoughts on how i would improve
            it. you may view it if you wish, it's located at <Ia
                external
                href="/source/obsidian"
            >
                /source/obsidian
            </Ia>.
        </li>
        <li>
            <span class="col bright yellow">~</span>
            <b>
                moved to a new domain, <code>lapis-lanzuli.dev</code>.
            </b>
            don't worry; <code>lanzoor.dev</code> still redirects to this
            website! for more information, please refer to <Ia href="/domains">
                /domains
            </Ia>.
        </li>
        <li>
            <span class="col bright yellow">~</span>
            <b>improved the color scheme of panels.</b>
        </li>
        <li>
            <span class="col bright yellow">~</span>
            <b>redesigned the hydration screen.</b> now, instead of it being a boring
            ol' loading screen, it shows a cooler background.
        </li>
        <li>
            <span class="col bright yellow">~</span>
            <b>improved the following pages:</b>
            <ul>
                <li>the homepage.</li>
                <li>the profile page.</li>
                <li>the about page.</li>
                <li>the blog page.</li>
                <li>the credits page.</li>
                <li>the changelog page.</li>
                <li>the contact page.</li>
                <li>the domains page.</li>
            </ul>

            ...yeah that's pretty much the entire website lmao
        </li>
        <li>
            <span class="col bright yellow">~</span>
            <b>
                improved style definitions for <code>code</code> and
                <kbd>kbd</kbd> elements.
            </b>
        </li>
        <li>
            <span class="col bright yellow">~</span>
            <b>improved the <code>LzMeta</code> metadata format.</b>
        </li>
    </ul>
</section>
