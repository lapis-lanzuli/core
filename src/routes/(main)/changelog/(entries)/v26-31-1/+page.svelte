<script lang="ts">
    import { Ia } from "#lib/components/Links/index.ts";
    import Meta from "#lib/components/Meta.svelte";
    import { changelogMetadata } from "../metadata";
</script>

<section>
    <Meta metadata={changelogMetadata["v26-31-1"]} />

    <ul class="spacious">
        <li>
            <span class="col bright green">+</span>
            <b>
                added a project map in the <Ia href="/projects">projects</Ia> page.
            </b>
            i plan to replace the entire projects page with this map and still let
            users access the legacy version via <code>/projects/legacy</code>.
        </li>
        <li>
            <span class="col bright yellow">~</span>
            <b> improved color scheme of top panel. </b>
        </li>
        <li>
            <span class="col bright yellow">~</span>
            <b> improved mobile compatibility. </b>
        </li>
        <li>
            <span class="col bright yellow">~</span>
            <b>
                changed borders to use <code>em</code>/<code>rem</code> instead
                of <code>px</code> units.
            </b> now they don't consume 99.9% of the screen when on mobile. nice!
        </li>
    </ul>
</section>
