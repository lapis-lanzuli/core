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

    <h1>registered domains</h1>

    <p>
        <b>
            here's a list of domains i've bought which are related to this
            website.
        </b> updated instantly after i buy a new one.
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
            <code>lanzoor.dev</code> (redirects to
            <code>lapis-lanzuli.dev</code>, although i might renovate it for
            archived projects)
        </li>
        <li>
            <code>lanzoor.xyz</code> (redirects to
            <code>lapis-lanzuli.dev</code>)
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
        also, i do not own <code>lanzoor.com</code>. it's probably worth
        mentioning that it didn't exist until i bought
        <code>lanzoor.dev</code>.
    </p>

    <h1>registrar</h1>

    <p>
        <b>
            all of my domains are registered via
            <Ia href="https://porkbun.com/" external>Porkbun</Ia>!
        </b>
        good registrar tbh
    </p>
</section>
