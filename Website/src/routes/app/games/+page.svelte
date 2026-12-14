<script>
    import './home.css';
    import './mobile_main.css';
    let { data } = $props();
    let toggled = $state(true);
</script>

<div id="wrapper">
  <nav class="sidebar" class:toggled id="nav">
    <a class="sidebar-brand" href="index.html">
      <span class="logo">Logo</span>
      <span class="brand-text">Brand</span>
    </a>
    <ul class="sidebar-nav">
      <li class="sidebar-item">
        <a class="sidebar-link" href="/app/games">
          <i class="fa-solid fa-gamepad"></i>
          <span>Games</span>
        </a>
      </li>
    </ul>
    <div class="sidebar-toggler-wrap d-none d-md-block">
      <button class="sidebar-toggler" aria-label="toggleBtn" type="button" onclick={() => toggled = !toggled}>
        <i class="fa-solid"
         class:fa-angle-left={!toggled}
         class:fa-angle-right={toggled}></i></button>
    </div>
      

  </nav>
  
  <div class="main-wrapper">
    
  </div>
</div>
