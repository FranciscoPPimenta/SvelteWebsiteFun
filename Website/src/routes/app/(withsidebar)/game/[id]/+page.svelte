<script lang="ts">
    import './home.css';
    import './mobile_main.css';
    import { slide } from 'svelte/transition';
    let { data } = $props();
    let toggled = $state(false);
    let gamesOpen = $state(false);
</script>


{data.game.name}