<script lang="ts">
    import Break from "#lib/components/Blocks/Break.svelte";
    import { Ia } from "#lib/components/Links/index.ts";
    import Meta from "#lib/components/Meta.svelte";
    import { changelogMetadata } from "../metadata";
</script>

<section>
    <Meta metadata={changelogMetadata["v26-30-2"]} />

    <p>NEVERMIND IM ON FIRE!!!</p>

    <ul>
        <li>
            <span class="col bright green">+</span>
            <b>
                added a <span class="hoverable" title="6 0 s m l a / s m/">
                    secret
                </span> page.
            </b>
        </li>
        <li>
            <span class="col bright yellow">~</span>
            <b> improved internal date & duration format helpers. </b>
        </li>
        <li>
            <span class="col bright yellow">~</span>
            <b> improved <Ia href="/projects">projects page</Ia>. </b> mostly
            i'm just <s class="dim">stealing</s> <i>taking inspirations</i> from github
            lmao
        </li>
        <li>
            <span class="col bright yellow">~</span>
            <b> improved <Ia href="/credits">credits page</Ia>. </b>
        </li>
        <li>
            <span class="col bright yellow">~</span>
            <b> improved accent colors. </b> i'm not learning color theory i'm lazyyyyy
            /j
        </li>
        <li>
            <span class="col bright yellow">~</span>
            <b> improved 404 page. </b>
        </li>
    </ul>

    <Break height="100vh" />

    <p class="dimmer">22aecwci</p>
</section>
