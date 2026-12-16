<script lang="ts">
    import './home.css';
    import './mobile_main.css';
    import { slide } from 'svelte/transition';
    let { data } = $props();

</script>

{data.game.game_name}