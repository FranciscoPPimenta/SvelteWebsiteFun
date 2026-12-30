<script lang="ts">
  import "./home.css";
  import "./mobile_main.css";
  import { slide } from "svelte/transition";
  import { page } from "$app/state";
  import { onMount } from 'svelte';
  import { isLoggedIn, logoutUser } from '#lib/auth.js';
  import { goto } from '$app/navigation';
  import type { User } from "@supabase/supabase-js";

  
  let { data } = $props();
  let toggled = $state(false);
  let gamesOpen = $state(false);
  let toolsOpen = $state(false);
  let mobile = $state(false);
  let accountOpen = $state(false);
  let loggedIn = $state<{ session: boolean; user: User | null } | null>(null);


  onMount(async()=>{
    mobile = window.innerWidth <= 768;
    loggedIn = await isLoggedIn();
  });

  let gamesActive = $derived(
    /^\/app\/games?|upcoming(_game)?(\/|$)/.test(page.url.pathname),
  );
  let toolsActive = $derived(/^\/app\/tools(\/|$)/.test(page.url.pathname));

  let accountActive = $derived(/^\/app\/account(\/|$)/.test(page.url.pathname));
</script>

<nav class="sidebar" class:toggled id="nav">
  <a class="sidebar-brand" href="index.html">
    <span class="sidebar-brand-icon">Logo</span>
    <span class="sidebar-brand-text">Brand</span>
  </a>
  <hr class="sidebar-divider-top" />

  <ul class="sidebar-nav" id="sidebarAccordion">
    <li class="sidebar-heading" class:active={gamesActive}>Games</li>
    <li class="sidebar-item">
      <button
        type="button"
        class="sidebar-link"
        class:collapsed={!gamesOpen}
        onclick={() => {
          gamesOpen = !gamesOpen;
          if (gamesOpen) toolsOpen = false; accountOpen = false;
        }}
        aria-expanded="false"
        aria-controls="collapseGames"
      >
        <i class="fa-solid fa-fw fa-gamepad"></i>
        <span>All Games</span>
      </button>
      {#if gamesOpen}
        <div
          id="collapseGames"
          class="sidebar-submenu"
          transition:slide={{ duration: toggled ? 0 : 300 }}
        >
          <div class="collapse-inner">
            {#if data.games}
              <h2 class="collapse-header">Released Games</h2>
              <a class="collapse-item" aria-label="all_games" href="/app/games">
                All of the Games
              </a>
              {#each data.games as game}
                <a class="collapse-item" href="/app/game/{game.id}">
                  {game.name}
                </a>
              {/each}
            {/if}
            {#if data.upcoming}
              <h2 class="collapse-header">Upcoming Games</h2>
              {#each data.upcoming as upcoming}
                <a class="collapse-item" href="/app/upcoming_game/">
                  {upcoming.game_name}
                </a>
              {/each}
            {/if}
          </div>
        </div>
      {/if}
    </li>
    <li class="sidebar-heading" class:active={toolsActive}>Tools</li>
    <li class="sidebar-item">
      <button
        type="button"
        class="sidebar-link"
        class:collapsed={!toolsOpen}
        onclick={() => {
          toolsOpen = !toolsOpen;
          if (toolsOpen) gamesOpen = false; accountOpen = false;
        }}
        aria-expanded="false"
        aria-controls="collapseTools"
      >
        <i class="fa-solid fa-sliders"></i>
        <span>All Tools</span>
      </button>
      {#if toolsOpen}
        <div
          id="collapseTools"
          class="sidebar-submenu"
          transition:slide={{ duration: toggled ? 0 : 300 }}
        >
          <div class="collapse-inner">
            <h2 class="collapse-header">Tools</h2>
            <a class="collapse-item" href="/app/tools/calculator">
              <i class="fa-solid fa-calculator"></i>
              Calculator/Builder
            </a>
            <a class="collapse-item" href="/app/tools/TeamBuilder">
              <i class="fa-solid fa-users"></i>
              Team builder
            </a>
          </div>
        </div>
      {/if}
    </li>
    <li class="sidebar-item account">
        {#if accountOpen}
          <div id="collapseAccount" class="sidebar-submenu account" transition:slide={{duration:toggled?0:300}}>
            <div class="collapse-inner">
              <h2 class="collapse-header">Account</h2>
              {#if !loggedIn?.session}
                <a class="collapse-item" href="/app/login">
                  <i class="fa-solid fa-user"></i>
                  {#if mobile } Login {:else} {#if toggled} Login {:else} Login/SignUp {/if} {/if}
                </a>
              {:else}
                <a class="collapse-item" class:toggled href="/app/account">
                  <i class="fa-solid fa-user"></i>
                  Account
                </a>
                <a class="collapse-item" class:toggled href="/app/account/favouriteGames">
                  <i class="fa-solid fa-ranking-star"></i>
                  Favourite Games
                </a>
                <a class="collapse-item" class:toggled href="#"
                  onclick={async (event) => {
                      event.preventDefault();

                      if (await logoutUser()) {
                          loggedIn = { session: false , user: null};
                          accountOpen = false;
                          await goto('/app/login');
                      }
                  }}>
                  <i class="fa-solid fa-arrow-right-from-bracket"></i>
                  Logout
              </a>
              {/if}
            </div>
          </div>
        {/if}
        <button type="button" class="sidebar-link" class:collapsed={!accountOpen}
        onclick={()=>{
          accountOpen = !accountOpen;
          if(toolsOpen) toolsOpen = false;
          if(gamesOpen) gamesOpen = false;
        }}
        >
          <i class="fa-solid fa-user"></i>
          Account
        </button>
    </li>
  </ul>

  <div class="sidebar-toggler-wrap d-md-block">

    <hr class="sidebar-divider-bottom" />
    <button
      class="sidebar-toggler"
      aria-label="toggleBtn"
      type="button"
      onclick={() => (toggled = !toggled)}
    >
      <i
        class="fa-solid"
        class:fa-angle-left={!toggled}
        class:fa-angle-right={toggled}
      ></i>
    </button>
  </div>
</nav>
