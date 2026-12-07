<script>
    import { onMount } from 'svelte';
    import './home.css';
    import './mobile_main.css';
    import { initializeSidebar } from './sidebar.js';
    let { data } = $props();

    onMount(initializeSidebar);
</script>

<div id="wrapper">

  <nav class="sidebar" id="sidebar" aria-label="Main navigation">

    <a class="sidebar-brand" href="index.html">
      <span class="sidebar-brand-icon"></span>
      <span class="sidebar-brand-text">Games</span>
    </a>

    <hr class="sidebar-divider-top">

    <ul class="sidebar-nav" id="sidebarAccordion">

    </ul>

    <div class="sidebar-toggler-wrap d-none d-md-block">
      <button class="sidebar-toggler" type="button" data-sidebar-toggle
              aria-controls="sidebar" aria-expanded="true" aria-label="Toggle sidebar">
        <i class="fa-solid fa-angle-left"></i>
      </button>
    </div>
  </nav>

  <div id="content-wrapper">

  </div>

</div>

