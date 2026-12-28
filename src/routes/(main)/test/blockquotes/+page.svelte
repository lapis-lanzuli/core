<script>
    import Info from "#lib/components/IconBlocks/Info.svelte";
    import Note from "#lib/components/IconBlocks/Note.svelte";
    import Warn from "#lib/components/IconBlocks/Warn.svelte";
    import WarnRed from "#lib/components/IconBlocks/WarnRed.svelte";
    import ContentWarning from "#lib/components/Information/ContentWarning.svelte";
    import Redirects from "#lib/components/Information/Redirects.svelte";
</script>

<section>
    <h1>blockquotes</h1>

    <blockquote>
        <p>
            <b>this is a normal blockquote.</b> lorem ipsum dolor sit amet, consectetur
            adipiscing elit
        </p>
    </blockquote>

    <blockquote>
        <p>
            <Note />
        </p>

        <p>
            <b>this is a note blockquote.</b>
            lorem ipsum dolor sit amet, consectetur adipiscing elit!
        </p>
    </blockquote>

    <blockquote class="info">
        <p>
            <Info />
        </p>

        <p>
            <b>this is an information blockquote.</b>
            lorem ipsum dolor sit amet, consectetur adipiscing elit :3
        </p>
    </blockquote>

    <blockquote class="warn">
        <p>
            <Warn />
        </p>

        <p>
            <b>this is a warning blockquote.</b>
            lorem ipsum dolor sit amet, consectetur adipiscing elit :o
        </p>
    </blockquote>

    <blockquote class="error">
        <p>
            <WarnRed />
        </p>

        <p>
            <b>this is also a warning blockquote, but <i>red</i>.</b>
            lorem ipsum dolor sit amet, consectetur adipiscing elit >:3
        </p>
    </blockquote>

    <ContentWarning>insert description</ContentWarning>
    <Redirects links={["/a", "/b", "/c"]} />
    <Redirects links={["/a", "/b", "/c", "/d", "/e", "/f"]} />
    <Redirects
        links={[
            "/bingchillingbingchillingbingchillingbingchillin",
            "/bingchillingbingchillingbingchillingbingchillinbingchillingbingchillinbingchillingbingchillin",
            "/bingchillingbingchillingbingchillingbingchillinbingchillingbingchillinbingchillingbingchillinbingchillingbingchillinbingchillingbingchillin",
        ]}
    />
</section>
