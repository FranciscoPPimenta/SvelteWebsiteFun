<script lang="ts">
    import './home.css';
    import './mobile_main.css';
    import { slide } from 'svelte/transition';
    let { data } = $props();
    let toggled = $state(false);
    let gamesOpen = $state(false);
    let toolsOpen = $state(false);
    
</script>

{#each data.games as game}
  {game.name}
{/each}