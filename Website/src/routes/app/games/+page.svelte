<script>
    import './home.css';
    import './mobile_main.css';
    import { slide } from 'svelte/transition';
    let { data } = $props();
    let toggled = $state(false);
    let gamesOpen = $state(false);
</script>

<div id="wrapper">
  <nav class="sidebar" class:toggled id="nav">
    <a class="sidebar-brand" href="index.html">
      <span class="sidebar-brand-icon">Logo</span>
      <span class="sidebar-brand-text">Brand</span>
    </a>
    <hr class="sidebar-divider-top">

    <ul class="sidebar-nav" id="sidebarAccordion">
      <li class="sidebar-heading">Games</li>
      <li class="sidebar-item">
        <button type="button"class="sidebar-link" class:collapsed={!gamesOpen}
          onclick={() => {gamesOpen = !gamesOpen; console.log("Games open:", gamesOpen); }}
          aria-expanded="false" aria-controls="collapseGames">
          <i class="fa-solid fa-fw fa-gamepad"></i>
          <span>All Games</span>
        </button>
        {#if gamesOpen}
          <div id="collapseGames" class="sidebar-submenu" transition:slide={{duration: toggled ? 0 : 300}}>
            <div class="collapse-inner">
              {#if data.games}
                <h2 class="collapse-header">Released Games</h2>
                {#each data.games as game}
                  <a class="collapse-item" href="/app/game/{game.id}">{game.name}</a>
                {/each}
              {/if}
              {#if data.upcoming}
                <h2 class="collapse-header">Upcoming Games</h2>
                {#each data.upcoming as upcoming}
                  <a class="collapse-item" href="#">{upcoming.game_name}</a>
                {/each}
              {/if}
            </div>
          </div>
        {/if}
      </li>
    </ul>
    <div class="sidebar-toggler-wrap d-none d-md-block">
      <button class="sidebar-toggler" aria-label="toggleBtn" type="button" onclick={() => toggled = !toggled}>
        <i class="fa-solid"
          class:fa-angle-left={!toggled}
          class:fa-angle-right={toggled}></i>    
      </button>
    </div>
  </nav>

  <div class="main-wrapper">
    
  </div>
</div>
