<script lang="ts">
    import Meta from "#lib/components/Meta.svelte";
    import Warn from "#lib/components/IconBlocks/Warn.svelte";
    import { Ia } from "#lib/components/Links/index.js";
    import type { LzMetadata } from "#lib/metadata.js";

    export const metadata: LzMetadata = {
        title: "contact",
        description:
            "a list of contact information, which includes where you can find me online.",
    };
</script>

<section>
    <Meta {metadata} />

    <p>
        got any
        <span class="col bright black">questions</span>,
        <span class="col bright yellow">suggestions</span>, or
        <span class="col bright red">concerns</span>? feel free use the contacts
        below to get in touch!
    </p>

    <h2>email</h2>

    <blockquote>
        <p>
            <b>
                primary link: <Ia href="mailto:mail@lapis-lanzuli.dev">
                    mail@lapis-lanzuli.dev
                </Ia>
            </b><br />
            clicking the link above will open a <code>mailto:</code> link.
        </p>
    </blockquote>

    <p>
        emails sent to
        <b>mail</b>,
        <b>hello</b>, or
        <b>support</b>
        are forwarded to my personal email address,
        <Ia href="mailto:lapis-lanzuli@proton.me">lapis-lanzuli@proton.me</Ia>.
        feel free to contact my personal email address as well.
    </p>

    <p>
        <b>
            replies currently come from
            <Ia href="mailto:lapis-lanzuli@proton.me">
                lapis-lanzuli@proton.me
            </Ia>, and not the
            <code><span class="dim">...</span>@lapis-lanzuli.dev</code> addresses.
        </b>
        thank you for your understanding!
    </p>

    <h2>social media</h2>

    <ul>
        <li>
            <h3>
                discord -

                <code>lapis_lanzuli</code>
            </h3>

            <p>
                i strongly recommend using Discord since i check it the most
                often.<br />
                you may send me a friend request,
                <b>
                    but i strongly recommend stating your inquiry with the
                    request so that i know you're not a scammer.
                </b>
            </p>
        </li>
        <li>
            <h3>
                reddit -

                <Ia href="https://www.reddit.com/user/lapislanzuli/" external>
                    u/lapislanzuli
                </Ia>
            </h3>

            <p>
                this is like an alternate contact method. use this if my discord
                gets hacked or something.<br />
                although i do own <code>u/lapis-lanzuli</code>, it was
                terminated for
                <span class="hoverable" title="REDDIT WHAT DID I EVEN DO.">
                    some unknown reason
                </span>.
            </p>
        </li>
    </ul>

    <blockquote class="warning">
        <p>
            <Warn />
        </p>

        <p class="col bright yellow">
            <b>please use my contact methods responsibly.</b>
        </p>

        <p>
            <b>
                messages containing spam, scams, harassment, abuse, or other
                inappropriate content may be ignored, blocked, reported, or
                otherwise dealt with at my discretion.
            </b>

            please be respectful and keep your messages relevant.
            <b>
                constructive feedback, questions, bug reports, and genuine
                inquiries are always welcome.
            </b>
        </p>

        <p>
            <b>
                please do not interact with me if all you're doing is being a
                jerk, disrespecting my efforts, or attempting to manipulate me.

                <i>
                    <u> i am a human being, not your servant. </u>
                </i>
            </b>
        </p>
    </blockquote>
</section>
