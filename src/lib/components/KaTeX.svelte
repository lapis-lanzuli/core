<script lang="ts">
    import katex from "katex";
    import "katex/dist/katex.min.css";

    let {
        content,
        display = false,
    }: {
        content: string;
        display?: boolean;
    } = $props();

    const html = $derived.by(() =>
        katex.renderToString(content, {
            displayMode: display,
            throwOnError: false,
        }),
    );
</script>

{@html html}
