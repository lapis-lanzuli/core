<script lang="ts">
    import { Ia } from "#lib/components/Links/index.js";
    import Meta from "#lib/components/Meta.svelte";
    import type { LzMetadata } from "#lib/metadata.js";

    export const metadata: LzMetadata = {
        title: "domains",
        description:
            "information about which domains are actually mine and which are not.",
    };
</script>

<section>
    <Meta {metadata} />

    <h2>registered domains</h2>

    <p>
        <b>
            as of now, the only domains i have purchased that's related to this
            website are:
        </b>
    </p>

    <ul>
        <li>
            <code>lapis-lanzuli.dev</code> (the main website)
        </li>
        <li>
            <code>lapis-lanzuli.xyz</code> (redirects to
            <code>lapis-lanzuli.dev</code>)
        </li>
        <li>
            <code>lanzoor.dev</code> (the sub-main website)
        </li>
        <li>
            <code>lanzoor.xyz</code> (redirects to <code>lanzoor.dev</code>)
        </li>
    </ul>

    <p>
        <b>
            subdomains of the websites above, such as <code>
                <u>archive</u>.<span class="dim">lapis-lanzuli.dev</span>
            </code> are indeed mine.
        </b>
    </p>

    <p>
        if you see ANY other domain that's not on the list above,
        <i class="col bright red"><b>it's not affiliated with me!</b></i>
    </p>

    <p class="dim">
        also... i do not own <code>lanzoor.com</code>. it's probably worth
        mentioning that it didn't exist until i bought
        <code>lanzoor.dev</code>.
    </p>

    <h2>registrar</h2>

    <p>
        <b>
            all of my domains are registered via
            <Ia href="https://porkbun.com/" external>Porkbun</Ia>!
        </b>
        good registrar tbh
    </p>
</section>
