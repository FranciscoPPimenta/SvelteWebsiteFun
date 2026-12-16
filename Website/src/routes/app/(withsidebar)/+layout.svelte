<script lang="ts">
    import Sidebar from '#lib/sidebar/Sidebar.svelte';

    let { data, children } = $props();
</script>



<div id="wrapper">
  <Sidebar {data} />
  <div class="main-wrapper">
    {@render children()}
  </div>
</div>

