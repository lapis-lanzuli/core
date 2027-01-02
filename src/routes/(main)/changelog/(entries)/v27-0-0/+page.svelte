<script lang="ts">
    import { Ia } from "#lib/components/Links/index.ts";
    import Meta from "#lib/components/Meta.svelte";
    import { changelogMetadata } from "../metadata";
</script>

<section>
    <Meta metadata={changelogMetadata["v27-0-0"]} />

    <p>hi guys wassup</p>

    <ul class="spacious">
        <li>
            <span class="col bright yellow">~</span>
            <b>
                updated <Ia href="/profile">profile</Ia> page.
            </b>
        </li>
        <li>
            <span class="col bright yellow">~</span>
            <b>
                updated <Ia href="/projects">projects</Ia> page.
            </b>
        </li>
    </ul>
</section>
