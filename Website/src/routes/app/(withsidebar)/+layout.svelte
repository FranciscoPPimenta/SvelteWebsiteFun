<script lang="ts">
  import Sidebar from "#lib/sidebar/Sidebar.svelte";
  import { page } from "$app/state";

  let { data, children } = $props();
</script>

<div id="wrapper">
  {#if !page.error}
    <Sidebar {data} />
  {/if}
  <div class="main-wrapper">
    {@render children()}
  </div>
</div>
