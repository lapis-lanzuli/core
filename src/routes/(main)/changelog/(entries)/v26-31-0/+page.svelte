<script lang="ts">
    import { Ia } from "#lib/components/Links/index.ts";
    import Meta from "#lib/components/Meta.svelte";
    import { changelogMetadata } from "../metadata";
</script>

<section>
    <Meta metadata={changelogMetadata["v26-31-0"]} />

    <p>welp i guess i just can't stop updating. welcome to the genesis</p>

    <p>
        <b>hopefully this is the last update for the year.</b> i wanna take a
        rest and actually focus on my other projects
        <span class="dim">(...and yet i keep finding stuff to work on)</span>
    </p>

    <ul class="spacious">
        <li>
            <span class="col bright yellow">~</span>
            <b> improved colors. </b> after negotiating with CSS for hours and
            hours it's finally done. this is still quite an experimental feature
            sooo i'd like to hear your feedback!
            <Ia href="https://github.com/lapis-lanzuli/lzcolors" external>
                my colors
            </Ia>
        </li>
        <li>
            <span class="col bright yellow">~</span>
            <b>
                improved accessibility of <code>a</code> and <code>Ia</code> elements.
            </b>
            this was done by adding a neat dotted underline below them
        </li>
        <li>
            <span class="col bright yellow">~</span>
            <b> improved component designs. </b> collapsibles my beloved.
        </li>
    </ul>
</section>
