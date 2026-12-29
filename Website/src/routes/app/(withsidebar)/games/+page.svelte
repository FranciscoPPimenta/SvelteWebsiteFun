<script lang="ts">
    import './home.css';
    import './mobile_main.css';
    import { slide } from 'svelte/transition';
    let { data } = $props();
    let toggled = $state(false);
    let gamesOpen = $state(false);
    let toolsOpen = $state(false);
    
</script>

<div class="container-fluid p-0">
    <div class="row g-0">
        <div id="carousel" class="carousel slide carousel-fade" data-bs-ride="carousel">
            <div class="carousel-indicators">
                {#if data.games?.length}
                        {#each data.games as game,index}
                            <button type="button" data-bs-target="#carousel" data-bs-slide-to={index} class={index === 0 ? "active" : ""} aria-current={index === 0 ? "true" : undefined} aria-label={`Slide ${index + 1}`}></button>
                        {/each}
                {:else}
                    <p>No games found.</p>
                {/if}
            </div>
            <div class="carousel-inner">
                {#if data.games?.length}
                    {#each data.games as game,index}
                        <div class="carousel-item {index === 0 ? 'active' : ''} carouselItems">
                            <img src="{game.main_image}" class="d-block w-100 carouselImgs" alt="">
                            <div class="carousel-caption d-none d-sm-block">
                                <h5>{game.name}</h5>
                            </div>
                        </div>
                    {/each}
                {:else}
                    <p>No games found.</p>
                {/if}
            </div>
            <button class="carousel-control-prev" type="button" data-bs-target="#carousel" data-bs-slide="prev">
                <span class="carousel-control-prev-icon" aria-hidden="true"></span>
                <span class="visually-hidden">Previous</span>
            </button>
            <button class="carousel-control-next" type="button" data-bs-target="#carousel" data-bs-slide="next">
                <span class="carousel-control-next-icon" aria-hidden="true"></span>
                <span class="visually-hidden">Next</span>
            </button>
        </div>
    </div>
    <div class="row" id="allGames">
        
    </div>
  </div>
