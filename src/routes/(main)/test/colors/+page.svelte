<script lang="ts">
    const normal: string[] = [];

    for (let i = 0; i <= 100; i += 5) normal.push(`--accent-${i}`);

    const desat: string[] = [];

    for (let i = 0; i <= 100; i += 5) desat.push(`--accent-d${i}`);

    const normalterm: string[] = [
        "black",
        "red",
        "orange",
        "yellow",
        "green",
        "cyan",
        "blue",
        "purple",
        "magenta",
    ];

    const darkterm = normalterm.map((e) => {
        return `dark-${e}`;
    });

    const brightterm = normalterm.map((e) => {
        return `bright-${e}`;
    });
</script>

<section id="intro">
    <h1>colors</h1>

    <h2>accent colors</h2>

    <p>
        unfortunately for you, i have a <code>#each</code>axe.
    </p>

    <div class="colors">
        <div class="color-group">
            <div class="text">normal</div>
            {#each normal as n}
                <div
                    class="color"
                    style="background: var({n})"
                    title="272n{n.replace('--accent-', '')}"
                ></div>
            {/each}
        </div>
        <div class="color-group">
            <div class="text">desat</div>
            {#each desat as d}
                <div
                    class="color"
                    style="background: var({d})"
                    title="272d{d.replace('--accent-d', '')}"
                ></div>
            {/each}
        </div>
    </div>

    <h2>normal colors</h2>

    <p>
        these were like. heavily inspired by terminal colors. they look pretty
        cool hehe
    </p>

    <div class="colors">
        <div class="color-group">
            <div class="text">dark</div>
            {#each darkterm as d}
                <div
                    class="color"
                    style="background: var(--{d})"
                    title={d}
                ></div>
            {/each}
        </div>
        <div class="color-group">
            <div class="text">normal</div>
            {#each normalterm as n}
                <div
                    class="color"
                    style="background: var(--{n})"
                    title={n}
                ></div>
            {/each}
        </div>
        <div class="color-group">
            <div class="text">bright</div>
            {#each brightterm as b}
                <div
                    class="color"
                    style="background: var(--{b})"
                    title={b}
                ></div>
            {/each}
        </div>
    </div>
</section>

<style>
    .colors {
        display: flex;
        flex-direction: column;
        gap: 0.5em;
    }

    .color-group {
        display: flex;
        flex-direction: row;
        align-items: center;
        flex-wrap: wrap;
        gap: 0.5em;

        background: rgba(100, 0, 255, 0.25);
        border-radius: 1em;
        border: 2px solid var(--accent-80);
        color: var(--accent-90);

        padding: 1em;
    }

    .color-group .text {
        width: 10rem;
    }

    .color {
        width: 2em;
        height: 2em;
        border-radius: 0.25em;
        transition: 200ms ease;
    }

    .color:hover {
        transform: scale(1.25);
        cursor: pointer;
    }
</style>
