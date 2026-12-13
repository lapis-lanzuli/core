<script lang="ts">
    import { pickRandom, randInt } from "#lib";
    import type { LzMetadata } from "#lib/metadata.js";
    import Meta from "#lib/components/Meta.svelte";
    import { Ia } from "#lib/components/Links/index.ts";

    const profileDesc = "very cool profile image of my original character Iris";
    const timeFormatter = new Intl.DateTimeFormat("en-US", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
        timeZone: "Asia/Seoul",
    });

    const dateFormatter = new Intl.DateTimeFormat("en-US", {
        month: "long",
        day: "2-digit",
    });

    const formatTime = () => timeFormatter.format(new Date()).toUpperCase();
    const formatDate = () => dateFormatter.format(new Date());

    let time = $state(formatTime());
    let date = $state(formatDate());

    const interval = setInterval(() => {
        time = formatTime();
        date = formatDate();
    }, 5000);

    $effect(() => {
        return () => clearInterval(interval);
    });

    // if ur seeing this uhh then can you please recommend me more trivia i honestly don't fkn know what to write anymore

    const triviaList = [
        // Programming & Tech
        "i have a very weird love-hate relationship with programming.",
        "SvelteKit is my favorite framework.",
        "i like giving my projects unnecessarily elaborate names.",
        "i HATE REACT. screw React states.",
        "the first webpage I ever made was a page for my conlang, Lanzoorian.<br>yes, i know that name sucks. anyways, this conlang has been retired since then in favor of Lanzavel.",
        "this site actually started as a single-page profile website.",
        "i absolutely HATE recursive functions.",
        "i like CLIs more than i probably should.",
        "i have a python program that backs up my workspace folder.",
        "i once spent 2 hours struggling while editing a project<br>until i realized i was in the wrong directory. 🤦",
        "i make webpage games to study and memorize stuff for my tests.",

        // Languages
        "contrary to popular belief, my favorite language is actually English.",
        "i like how Japanese letters look.",
        'my favorite sound is <span class="ipa">/x/</span>.',
        'i pronounce GIF as <span class="ipa">/gɪf/</span>.',
        "i really like words with unusual consonant clusters.",
        "i'm really inconsistent when it comes to writing.",
        "i think Latin makes every word sound like a mythical artifact.",
        "i have a weird obsession with Greek letters.",

        // Common
        "i have a love-hate relationship with math;<br>love because math is actually a goated subject,<br>and hate because of how it's taught and forced.",
        "my favorite color is purple. it used to be blue, though.",
        "my favorite numbers are 11, 13, and 17.<br>i especially like 13 for some reason.",
        "i can see colors in numbers for some reason. 3 is yellow-ish beige, 7 is either tan or cyan, and so on.",
        "water is the best drink.",
        "i enjoy going down extremely specific rabbit holes.",
        "i am obsessed with monospace fonts.",
        "i can spend an unreasonable amount of time choosing a font.",
        "i have a tendency to memorize random things perfectly.",
        "this sentence is false. :trollface:",
    ];

    const specialTriviaList = [
        // Programming
        "text-shadow: 0 0 10px currentColor™",
        "CSS is a programming language if you believe hard enough...",

        // Funni
        "i think this text is yellow. feel free to prove me wrong.",
        "i'm allergic to peaches.",
        "emu is meaning smile!! :walc",
        "visual/studio",
        '"you sound vaguely russian lmao" - filipino guy',

        // Easter Eggs
        "i am legally required to put at least one easter egg in every website I make.",
        "enter the konami code. you won't regret it...",
        "may the eggs duplicate in peace.",
        "it-all-begins.",
        "Lan lan man. The sixteenth developer, lying hidden somewhere in this website. The one they call the Ultimate Procrastinator. Watch out for him.",
        "what happens when you shatter the boundaries?",

        '<b class="col bright yellow">hey, thank you for spending a little bit of your time here! ♡</b><br>i put a lot of myself into the things i make, so knowing that someone chose to look at them really means a lot to me.',
    ];

    type TriviaType = null | "normal" | "special";

    function pickTrivia() {
        let list;

        const roll = randInt(1, 1000);

        if (roll <= 50) {
            // special: 5%
            triviaType = "special";
            list = specialTriviaList;
        } else {
            triviaType = "normal";
            list = triviaList;
        }

        trivia = pickRandom(list);
    }

    let trivia = $state("");
    let triviaType = $state<TriviaType>(null);

    export const metadata: LzMetadata = {
        title: "profile",
        description: "a short section dedicated to my profile!",
    };
</script>

<section id="intro">
    <Meta {metadata} />

    <div class="card">
        <div class="wrapper">
            <img
                class="profile"
                src="/assets/iris.png"
                alt={profileDesc}
                title={profileDesc}
            />
        </div>

        <div class="group">
            <div class="name">Lapis Lanzuli</div>

            <div class="handle"><b>@lapis-lanzuli</b> ⬩ @lanzoor</div>
        </div>
    </div>

    <p>
        hey, nice to see you again! :D <b>
            my name is <span class="col bright purple">Lapis Lanzuli</span>.
        </b>
    </p>

    <p>
        this is just my profile page, which contains anything about me that you
        might find useful. have fun!
    </p>
</section>

<section id="bio">
    <p>a few notes about myself:</p>

    <ul class="spacious">
        <li>
            <div class="content">
                <p>
                    <b>
                        i go by the name of
                        <span class="col bright purple">Lapis Lanzuli</span>,
                        which is roughly pronounced
                        <span class="ipa">/ˈlæpɪs lænˈzʊliː/</span>.
                    </b>
                </p>

                <p>
                    my other names include <span class="col bright purple">
                        Lanzoor
                    </span>
                    (former name), la peace, Lanzy (<span class="ipa">
                        /ˈlæn.ziː/
                    </span>), Lapis, Lanzuli, lan lan man and Lan Z. Oore.
                </p>
            </div>
        </li>
        <li>
            <div class="content">
                <p>
                    <b>
                        my pronouns are <b class="col bright purple">
                            they/she
                        </b>.
                    </b>
                    since these are just pronouns that i'm the most comfortable with,
                    feel free to use
                    <span class="col bright red">any/all</span>.
                </p>
            </div>
        </li>
        <li>
            i'm aroace. <span class="dim">(aromatic asexual)</span>
        </li>
        <li>
            <b>i am from South Korea 🇰🇷!</b> i currently live in a small-ish
            city located in 📍 Gyeonggi-do.<br />
            no i am not from North Korea, yes there's a difference.
        </li>
        <li>
            <div class="content">
                <p>
                    <b>
                        we use the glorious GMT+9 <span class="dim">
                            (KST, Korean Standard Time)
                        </span> timezone.
                    </b><br />
                    it is currently
                    <span
                        title="this counter is updated every 5 seconds. i don't want to overload your browser, yk."
                    >
                        <b>{time}</b>, <b>{date}</b>
                    </span>
                    in my location.
                </p>
            </div>
        </li>
        <li>
            <b>my MBTI type is <span class="col bright cyan">INTP</span>.</b> i am
            the #1 overthinker in korea trust
        </li>
        <li>
            <b>i am <i>EXTREMELY</i> introverted unless i'm online.</b> i have
            intense social anxiety.<br />
            please ignore me if you <i>somehow</i> manage to find me in real life
            /hj
        </li>
        <li>
            <b> i'm autistic, and i show symptoms related to ADHD and OCD. </b>
            i also tend to overreact to everything, which means that i may start a
            drama without noticing.
            <b>
                if i'm bothering you, then <i>please</i> let me know.
            </b>
        </li>
        <li>
            <b>
                i absolutely <i>HATE</i> memorizing stuff without second thought.
            </b><br />

            i like to understand why and how things actually work.
        </li>
        <li>
            <b>i love yapping</b>, whether it'd be yapping myself or listening
            to someone yap.
        </li>
        <li>
            <div class="content">
                <p>
                    <b>
                        my rule is: <i>if you respect me, i respect you.</i>
                    </b>
                    it's that simple!<br />
                    i enjoy talking with people who are open-minded and willing to
                    have genuine conversations.
                    <i>
                        please do not talk to me if all you do is ragebait or
                        make fun of me.
                    </i>
                </p>
            </div>
        </li>
    </ul>
</section>

<section id="interests">
    <h1>interests</h1>

    <p>
        <b>as you can probably see i have a LOT of interests.</b> explaining all of
        them in a long paragraph would be rather unproductive, so instead here's a
        list of collapsibles of things i'm interested in.
    </p>

    <details id="tech" class="collapsible">
        <summary>i like anything tech-related!</summary>

        <section class="content">
            <p>
                <b>
                    programming has always been my favorite hobby, and also the
                    hobby i'm the most passionate about.
                </b>

                i actually started taking programming seriously in around
                <span class="col bright cyan">late 2024</span>. since then it's
                become one of my favorite hobbies.
            </p>

            <p>
                <b>
                    most of my projects are web-based because of how accessible
                    the web is.
                </b>
                if someone has a browser,
                <i>they can view what i build instantly</i> without having to download
                or compile anything.
            </p>

            <div class="stacks">
                <div class="stack svelte" title="SVELTE SUPREMACY RAHHHH">
                    SvelteKit
                </div>
                ⬩
                <div class="stack svelte">Svelte</div>
                ⬩
                <div class="stack react">React</div>
                ⬩
                <div class="stack js">JavaScript</div>
                ⬩
                <div class="stack ts">TypeScript</div>
                ⬩
                <div class="stack css">CSS</div>
                ⬩
                <div class="stack html">HTML</div>
            </div>

            <div class="stacks">
                <div class="stack python">Python</div>
                ⬩
                <div class="stack c">C</div>
                ⬩
                <div class="stack assembly">x86_64 Assembly (NASM Syntax)</div>
            </div>

            <div class="stacks">
                <div class="stack shell">Bash</div>
                ⬩
                <div class="stack shell">Zsh</div>
            </div>

            <p>
                <b>
                    i primarily use SvelteKit for web projects, since it aligns
                    with my coding principles and doesn't have much boilerplate.
                </b>
                i also <span class="dim">(unfortunately)</span> have experience
                with React. i have some experience with backend development as
                well. i've built
                <b>
                    REST APIs, Discord bots, database integrations, and API
                    systems
                </b> although most of them have been discontinued due to dismotivation.
            </p>

            <p>
                <b> i usually write scripts with python and bash. </b>
                i often make CLI/TUI programs & utilities and automate repetitive
                tasks, such as making backups and running long commands. i like solving
                <i>real</i> problems (see <Ia
                    external
                    href="https://github.com/lapis-lanzuli/kagipass"
                >
                    kagipass
                </Ia>)
            </p>

            <p>
                lately i've also been getting into some low-level programming as
                well. i learn C alongside assembly because i want to understand
                how systems actually work.
            </p>

            <hr />

            <p>
                over time my interest in programming has also led me towards
                networking and cybersecurity.

                <b>
                    i like understanding how systems

                    <span class="col bright cyan">communicate</span>, where they
                    can
                    <span class="col bright red">fail</span>, and how they can
                    be
                    <span class="col bright green">improved</span>.
                </b>
                i like learning networking as well as how the internet actually works.
                i'm also really interested in OSINT and OPSEC.
            </p>
        </section>
    </details>

    <details id="languages" class="collapsible">
        <summary>i like learning and making languages!</summary>

        <section class="content">
            <p>
                <b>i can speak korean, english and chinese to some extent.</b> i'm
                currently learning chinese, spanish and german!
            </p>

            <p>
                <b>
                    i love studying grammar, pronunciation, writing systems, and
                    other aspects of linguistics.
                </b>
                i like exploring how languages work because i want to help others
                learn languages in more efficient ways.
            </p>

            <p>
                i also occasionally spend my time making conlangs. most of them
                are dead, duh.
            </p>
        </section>
    </details>

    <details id="stem" class="collapsible">
        <summary> i like science and math! </summary>

        <section class="content">
            <p>
                i <i>really</i> enjoy solving math problems in my free time,
                <b>especially calculus and algebra.</b>
                <b>i have experience with writing LaTeX notes and proofs.</b>
                i've created multiple math-related animations and demonstrations using
                <code>manim</code>.
            </p>

            <p>
                i enjoy studying most branches of science, but i especially find <b>
                    astronomy, physics, and chemistry
                </b>
                the best.
                <b>
                    i have been interested in astronomy since i was very young.
                </b> it eventually led me towards physics. i enjoy learning about
                the principles that govern how the world works.
            </p>
        </section>
    </details>

    <details id="media" class="collapsible">
        <summary> i'm into a lot of medias! </summary>

        <section class="content">
            <p>
                <b>i enjoy watching stuff in my free time,</b> especially anime and
                object shows. my favorite genres of anime include comedy, tragedy,
                romance (especially yuri!!!) and slice of life.
            </p>

            <p>
                when programming or studying,
                <b>i always listen to music because it helps me lock in.</b>
                i enjoy listening to japanese music, (j-pop, vocaloid, anime music,
                etc.) electronic music, game OSTs, and classical music.
            </p>

            <p>
                <b> i play games as a way to just distract myself have fun. </b>
                i don't really take gaming competitively or seriously, though.
            </p>

            <h2>rhythm games</h2>

            <p>
                <b>rhythm games are actually my favorite type of games!</b><br
                />
                i really don't know why, maybe i just like mashing my keyboard until
                it breaks?
            </p>

            <div class="stacks">
                <div
                    class="stack"
                    title="no bro it's not tap tap tap TAP tap it's actually tap tap TAP tap tap"
                >
                    A Dance of
                    <span class="col bright red">Fire</span> and
                    <span class="col bright blue">Ice</span>
                </div>
                ⬩
                <div
                    class="stack"
                    title="click the rhombicosidodecahedrons        to the beat"
                >
                    <span class="col bright magenta">osu!</span>
                </div>
                ⬩
                <div class="stack" title="PHENOMENAL game btw. life/changing">
                    <span style="color: #ff0070">vivid</span>/<span
                        style="color: #00ffff"
                    >
                        stasis
                    </span>
                </div>
            </div>

            <h2>idle games</h2>

            <p>
                tbf idle games are way too underrated. i like growth&trade; and
                BIG numbers.
            </p>

            <div class="stacks">
                <div
                    class="stack col bright cyan"
                    title="haha number go up simulator go brrr"
                >
                    Antimatter Dimensions
                </div>
                ⬩
                <div class="stack col bright blue">Cell to Singularity</div>
                ⬩
                <div class="stack col bright orange">Idle Slayer</div>
            </div>

            <h2>platformer games</h2>

            <p>
                platformer games are really fun to grind and get better at.<br
                />

                <span class="dim small">
                    yes, i consider Geometry Dash to be a platformer game.
                    whatever
                </span>
            </p>

            <div class="stacks">
                <div
                    class="stack col bright yellow"
                    title="duh duh duh duh dudududududududu- GEOMETRY DASH *epic drop*"
                >
                    Geometry Dash
                </div>
                ⬩
                <div
                    class="stack col bright red"
                    title="omg it peak platformer gaem!!"
                >
                    Celeste
                </div>
            </div>

            <h2>other games</h2>

            <div class="stacks">
                <div class="stack col green" title="creeper aww mann">
                    Minecraft
                </div>
                ⬩
                <div
                    class="stack col bright black"
                    title="Lan lan man. The sixteenth developer, lying hidden somewhere in this website. The one they call the Ultimate Procrastinator. Watch out for him."
                >
                    Danganronpa
                </div>
            </div>
        </section>
    </details>

    <details id="making-stuff" class="collapsible">
        <summary> i like making stuff! </summary>

        <section class="content">
            <p>
                <b>
                    although most of the videos are for my friend group, i also
                    occasionally post funny videos to youtube.
                </b> most of them are just EXTREMELY NICHE memes, but i do make quality
                content once in a blue moon.
            </p>
        </section>
    </details>
</section>

<section id="trivia">
    <h1>trivia</h1>

    <p>
        want to learn something random about me?
        <b>click the button below!</b>
    </p>

    <button onclick={pickTrivia}>generate trivia</button>

    <p class="quote {triviaType}">
        {#if triviaType === "normal"}<b>did you know?</b><br />{/if}
        {@html trivia}
    </p>
</section>

<style lang="css">
    #intro {
        background: rgba(0, 0, 0, 0.6);
    }

    #intro .card {
        align-self: flex-start;

        display: flex;
        flex-direction: row;
        align-items: flex-start;
        justify-content: center;
        gap: 2rem;
        padding: 2rem;

        background: black;
    }

    #intro .card .wrapper {
        border: 4px solid rgb(219, 194, 255);
        box-shadow:
            0 0 20px rgb(91, 4, 179),
            inset 0 0 20px rgb(91, 4, 179);
        padding: 0.5rem;
        line-height: 0;
    }

    #intro .card .wrapper .profile {
        max-width: 7.5rem;
        max-height: 7.5rem;
    }

    #intro .card .wrapper .profile:hover {
        transform: scale(0.95);
        cursor: pointer;
    }

    #intro .card .group {
        text-align: left;
        display: flex;
        flex-direction: column;
        align-items: flex-start;
        justify-content: flex-start;
        gap: 0.25rem;
    }

    #intro .card .group .name {
        position: relative;
        color: white;
        text-shadow: 0 0 10px rgba(255, 255, 255, 0.5);
        font-size: 2rem;
        font-weight: 600;
        letter-spacing: 0.1rem;
    }

    #intro .card .group .handle {
        opacity: 0.75;
    }

    #bio {
        background:
            radial-gradient(
                circle at 20% 40%,
                rgba(255, 255, 255, 0.05) 8%,
                transparent 8.1%
            ),
            radial-gradient(
                circle at 90% 60%,
                rgba(255, 255, 255, 0.05) 7%,
                transparent 7.1%
            ),
            radial-gradient(
                circle at 70% 30%,
                rgba(255, 255, 255, 0.025) 10%,
                transparent 10.1%
            ),
            radial-gradient(
                circle at 50% 80%,
                rgba(255, 255, 255, 0.025) 20%,
                transparent 20.1%
            ),
            #111;
    }

    #bio > h1 {
        font-size: 1.5rem;
    }

    #bio > h1 .col {
        font-size: 1.25em;
    }

    #tech {
        background-image: url("/assets/backgrounds/vscodium.png");
        background-position: center center;
        background-repeat: no-repeat;
        background-size: cover;
        background-attachment: fixed;
    }

    #tech > .content {
        background: rgba(0, 0, 0, 0.5);
        backdrop-filter: blur(2px);
        color: rgba(240, 240, 255, 0.75);
    }

    #tech > .content b {
        color: rgba(230, 230, 255, 0.8);
    }

    #tech > .content h1,
    #tech > .content h2,
    #tech > .content h3 {
        color: rgba(220, 220, 255, 0.9);
    }

    .stacks {
        display: flex;
        flex-direction: row;
        align-items: center;
        justify-content: flex-start;
        flex-wrap: wrap;
        gap: 1rem;
        color: #444;

        padding: 0 2rem;
        text-shadow: 0 0 20px
            oklch(from currentColor calc(l * 0.7) calc(c * 2) calc(h + 10));
    }

    .stacks .stack {
        font-family: "JetBrains Mono";
        font-size: 1rem;
        letter-spacing: 0.15rem;
        font-weight: 400;
        color: white;

        background: transparent;
        transition: 200ms ease;
    }
    .stacks .stack.svelte {
        color: #ff3e00;
    }
    .stacks .stack.react {
        color: #61dafb;
    }
    .stacks .stack.js {
        color: #f7df1e;
    }
    .stacks .stack.ts {
        color: #017acb;
    }
    .stacks .stack.css {
        color: #264de4;
    }
    .stacks .stack.html {
        color: #e44d26;
    }
    .stacks .stack.python {
        color: #387eb8;
    }
    .stacks .stack.c {
        color: #5c6bc0;
    }
    .stacks .stack.assembly {
        color: #8e6e63;
    }
    .stacks .stack.shell {
        color: #c1ffa2;
    }

    #languages ul li {
        margin: 1em 0;
    }

    #trivia {
        background:
            radial-gradient(
                circle at 15% 20%,
                rgba(80, 140, 255, 0.12) 0,
                rgba(80, 140, 255, 0.12) 8%,
                transparent 8.1%
            ),
            radial-gradient(
                circle at 85% 75%,
                rgba(180, 100, 255, 0.1) 0,
                rgba(180, 100, 255, 0.1) 12%,
                transparent 12.1%
            ),
            radial-gradient(
                circle at 70% 15%,
                rgba(255, 255, 255, 0.05) 0,
                rgba(255, 255, 255, 0.05) 3%,
                transparent 3.1%
            ),
            #111;
    }

    #trivia button {
        background: white;
        color: #111;
        padding: 0.5em 1rem;
        border: 2px solid white;
        border-radius: 200px;

        align-self: center;
        transition: 200ms ease;
    }

    #trivia button:hover {
        background: rgba(255, 255, 255, 0.05);
        box-shadow: inset 0 0 20px rgba(255, 255, 255, 0.25);
        color: white;
    }

    #trivia button:active {
        transform: scale(1.05);
        box-shadow: inset 0 0 20px rgba(255, 255, 255, 0.5);
    }

    #trivia .quote {
        text-align: center;
    }

    #trivia .quote.special {
        opacity: 0.95;
        color: var(--bright-yellow);
        text-shadow: 0 0 20px var(--yellow);
    }

    :global(html.shake) {
        animation: shake 150ms ease-in-out;
    }

    @keyframes shake {
        0%,
        100% {
            transform: translate(0, 0) rotate(0deg);
        }
        20% {
            transform: translate(-5px, 2px) rotate(0.5deg);
        }
        40% {
            transform: translate(5px, -2px) rotate(-0.5deg);
        }
        60% {
            transform: translate(-4px, -2px) rotate(0.5deg);
        }
        80% {
            transform: translate(4px, 2px) rotate(-0.5deg);
        }
    }
</style>
