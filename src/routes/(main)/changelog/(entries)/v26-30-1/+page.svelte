<script lang="ts">
    import { Ia } from "#lib/components/Links/index.ts";
    import Meta from "#lib/components/Meta.svelte";
    import { changelogMetadata } from "../metadata";
</script>

<section>
    <Meta metadata={changelogMetadata["v26-30-1"]} />

    <p>nevermind im making more stuff lmao</p>

    <ul class="spacious">
        <li>
            <span class="col bright green">+</span>
            <b>added statuses.</b> you can view it in the navigation panel or
            the dedicated <Ia href="/status">status page</Ia>.
        </li>
        <li>
            <span class="col bright green">+</span>
            <b>
                added
                <span
                    class="hoverable"
                    title="hoverable elements, just like this!"
                >
                    hoverables
                </span>.
            </b>
            these look pretty cool don't they?
        </li>
        <li>
            <span class="col bright yellow">~</span>
            <b> improved internal date & duration format helpers. </b>
        </li>
        <li>
            <span class="col bright yellow">~</span>
            <b> improved <Ia href="/changelog">changelog page</Ia>. </b>
        </li>
        <li>
            <span class="col bright yellow">~</span>
            <b>
                improved <Ia href="/changelog/conventions">
                    changelog conventions page
                </Ia>.
            </b>
        </li>
        <li>
            <span class="col bright yellow">~</span>
            <b> improved footer panel links. </b>
        </li>
        <li>
            <span class="col bright purple">ƒ</span>
            fixed an issue where sections in <Ia href="/credits">
                credits page
            </Ia> could have extremely large paddings on small devices.
        </li>
    </ul>
</section>
