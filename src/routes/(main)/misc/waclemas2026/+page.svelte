<script lang="ts">
    let canvas: HTMLCanvasElement;
    let width = $state(0);
    let height = $state(0);

    const FLAKE_COUNT = 100;

    class Snowflake {
        x = Math.random() * width;
        y = Math.random() * height;
        radius = Math.random() * 3 + 1;
        speed = Math.random() * 0.5 + 0.5;
        wind = Math.random() * 0.8 - 0.4;
        opacity = Math.random() * 0.5 + 0.4;

        update() {
            this.y += this.speed;
            this.x += this.wind;

            if (this.y > height + 10) {
                this.y = -10;
                this.x = Math.random() * width;
            }

            if (this.x > width + 10) this.x = -10;
            if (this.x < -10) this.x = width + 10;
        }

        draw(ctx: CanvasRenderingContext2D) {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(255, 255, 255, ${this.opacity})`;

            ctx.shadowBlur = 12;
            ctx.shadowColor = "rgba(200, 255, 255, 0.8)";

            ctx.fill();
        }
    }

    let flakes: Snowflake[] = [];

    function resize() {
        if (!canvas) return;

        width = window.innerWidth;
        height = window.innerHeight;

        const dpr = window.devicePixelRatio || 1;

        canvas.width = width * dpr;
        canvas.height = height * dpr;

        const ctx = canvas.getContext("2d");
        ctx?.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function animate() {
        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        ctx.clearRect(0, 0, width, height);

        for (const flake of flakes) {
            flake.update();
            flake.draw(ctx);
        }

        requestAnimationFrame(animate);
    }

    $effect(() => {
        if (!canvas) return;

        resize();

        flakes = Array.from({ length: FLAKE_COUNT }, () => new Snowflake());

        const frame = requestAnimationFrame(animate);

        return () => cancelAnimationFrame(frame);
    });
</script>

<svelte:window onresize={resize} />

<canvas bind:this={canvas} class="snow"></canvas>

<section class="xmas">
    <section>
        <h1>merry christmas!</h1>

        <p>
            it's already december 25th, huh. time indeed flies lmao<br />
            for whoever's reading this, i wish you a merry christmas and a great day!
            {":>"}<br />
            thank you so much for the amazing support this year.
            <b>see you at v27.0.0!</b>
        </p>
    </section>
</section>

<style>
    :root {
        --christmas-red: rgb(255, 0, 0);
        --christmas-green: rgb(0, 128, 0);

        --christmas-red-light: rgb(255, 117, 117);
        --christmas-green-light: rgb(81, 255, 81);
        --christmas-snow: rgb(200, 254, 255);
    }

    .xmas {
        background-image: url("/static/assets/backgrounds/waclemas-2026.png");
        background-position: center center;
        background-repeat: no-repeat;
        background-size: cover;
        background-attachment: fixed;

        padding: 3em 3em;
        box-shadow: inset 0 0 100px var(--christmas-snow);
    }

    .xmas > section {
        background: rgba(200, 255, 255, 0.75);
        box-shadow: 0 25px 50px rgba(0, 0, 0, 0.25);

        backdrop-filter: blur(5px);
        z-index: 1001;

        transition: 200ms ease;
    }

    .xmas > section h1 {
        text-align: center;

        animation: christmasPulse 5s linear infinite;
    }

    .xmas > section p {
        color: black;
        text-align: center;
    }

    .xmas > section b {
        color: white;
        animation: rainbowShadow 2s linear infinite;
    }

    @keyframes rainbowShadow {
        0% {
            text-shadow: 0 0 10px hsl(0, 100%, 80%);
        }
        12.5% {
            text-shadow: 0 0 10px hsl(45, 100%, 80%);
        }
        25% {
            text-shadow: 0 0 10px hsl(90, 100%, 80%);
        }
        37.5% {
            text-shadow: 0 0 10px hsl(135, 100%, 80%);
        }
        50% {
            text-shadow: 0 0 10px hsl(180, 100%, 80%);
        }
        62.5% {
            text-shadow: 0 0 10px hsl(225, 100%, 80%);
        }
        75% {
            text-shadow: 0 0 10px hsl(270, 100%, 80%);
        }
        87.5% {
            text-shadow: 0 0 10px hsl(325, 100%, 80%);
        }
        100% {
            text-shadow: 0 0 10px hsl(0, 100%, 80%);
        }
    }

    .xmas > section:hover {
        transform: rotateY(360deg);
        transform-style: preserve-3d;

        background: black;
        box-shadow:
            inset 0 0 100px rgba(255, 255, 255, 0.5),
            0 25px 50px rgba(0, 0, 0, 0.25);
    }

    .xmas > section:hover h1 {
        color: white;

        animation: none;
        animation: christmasShadowPulse 5s linear infinite;
    }

    .xmas > section:hover p {
        color: #ccc;
    }

    @keyframes christmasPulse {
        0% {
            color: var(--christmas-red);
            text-shadow: 0 0 20px var(--christmas-red-light);
        }

        50% {
            color: var(--christmas-green);
            text-shadow: 0 0 20px var(--christmas-green-light);
        }

        100% {
            color: var(--christmas-red);
            text-shadow: 0 0 20px var(--christmas-red-light);
        }
    }

    @keyframes christmasShadowPulse {
        0% {
            text-shadow: 0 0 20px var(--christmas-red-light);
        }

        50% {
            text-shadow: 0 0 20px var(--christmas-green-light);
        }

        100% {
            text-shadow: 0 0 20px var(--christmas-red-light);
        }
    }

    .snow {
        position: fixed;
        inset: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        z-index: 1000;
    }
</style>
