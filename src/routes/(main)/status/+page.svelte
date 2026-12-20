<script lang="ts">
    import { formatDateTime, formatDuration } from "#lib";
    import Meta from "#lib/components/Meta.svelte";
    import type { LzMetadata } from "#lib/metadata.js";
    import { LzStatusList } from "#lib/status.ts";

    export const metadata: LzMetadata = {
        title: "status",
        description: "view all of my past statuses!",
    };
</script>

<section>
    <Meta {metadata} />

    <p>here are all of my past statuses!</p>

    {#each LzStatusList as status}
        <hr />

        <div>
            <p class="dim">
                <b>{formatDateTime(status.time)}</b> ({formatDuration(
                    status.time,
                )} ago)
            </p>

            <p style="padding-left: 2rem;">
                {status.message}
            </p>
        </div>
    {/each}
</section>
