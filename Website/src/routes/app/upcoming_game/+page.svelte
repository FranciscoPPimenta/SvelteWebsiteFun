<script>
    import './home.css';
    import './mobile_main.css';
    let { data } = $props();
</script>
<div class="container-fluid">
    <div class="row">
        <div id="carousel" class="carousel slide carousel-fade" data-bs-ride="carousel">
            <div class="carousel-indicators">
                {#if data.game}
                    <button type="button" data-bs-target="#carousel" data-bs-slide-to="0" class="active" aria-current="true" aria-label="Slide 1"></button>
                {:else}
                    <p>No games found.</p>
                {/if}
            </div>
            <div class="carousel-inner">
            {#if data.game}
                <div class="carousel-item active carouselItems">
                    <img src="{data.game.main_image}" class="d-block w-100 carouselImgs" alt="...">
                    <div class="carousel-caption d-none d-md-block">
                        <h5>{data.game.game_name}</h5>
                    </div>
                </div>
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
</div>