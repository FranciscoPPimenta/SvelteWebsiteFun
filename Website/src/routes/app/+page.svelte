<script lang="ts">
    import './home_main.css';
    import './mobile_main.css';
    let { data }: { data: any } = $props();

    
    let youngestGame = $derived(
        data.games?.length
            ? data.games.reduce((youngest: any, game: any) => {
                return new Date(game.updated_date) > new Date(youngest.updated_date)
                    ? game
                    : youngest;
            })
            : null
    );

    let youngestGameName = $derived(youngestGame?.name ?? 'No games found');

    let timeSinceUpdate = $derived.by(() => {
    if (!youngestGame?.updated_date) return 'Unknown';

        const updated = new Date(youngestGame.updated_date);
        const now = new Date();

        const diff = now.getTime() - updated.getTime();

        const minutes = Math.floor(diff / (1000 * 60));
        const hours = Math.floor(diff / (1000 * 60 * 60));
        const days = Math.floor(diff / (1000 * 60 * 60 * 24));

        if (minutes < 1) return 'Just now';
        if (minutes < 60) return `${minutes} minutes ago`;
        if (hours < 24) return `${hours} hours ago`;
        if (days < 30) return `${days} days ago`;

        const months = Math.floor(days / 30);
        if (months < 12) return `${months} months ago`;

        const years = Math.floor(days / 365);
        return `${years} years ago`;
    });

</script>
<div class="container-fluid">
    <div class="row">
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
    <div class="row row-cols-1 row-cols-md-3 g-4">
        <div class="col">
            <div class="card mb-3">
                <div class="row g-0">
                    <div class="col-md-4">
                    <img src="{youngestGame.main_image}" class="img-fluid rounded-start img_card" alt="...">
                    </div>
                    <div class="col-md-8">
                    <div class="card-body">
                        <h5 class="card-title">Card title</h5>
                        <p class="card-text">This is a wider card with supporting text below as a natural lead-in to additional content. This content is a little bit longer.</p>
                        <p class="card-text">
                            <small class="text-body-secondary">Last updated {timeSinceUpdate}</small>
                        </p>
                    </div>
                    </div>
                </div>
            </div>
        </div>
        <div class="col">
            <div class="card mb-3">
                <div class="row g-0">
                    <div class="col-md-4">
                    <img src="{youngestGame.main_image}" class="img-fluid rounded-start img_card" alt="...">
                    </div>
                    <div class="col-md-8">
                    <div class="card-body">
                        <h5 class="card-title">Card title</h5>
                        <p class="card-text">This is a wider card with supporting text below as a natural lead-in to additional content. This content is a little bit longer.</p>
                        <p class="card-text">
                            <small class="text-body-secondary">Last updated {timeSinceUpdate}</small>
                        </p>
                    </div>
                    </div>
                </div>
            </div>
        </div>
        <div class="col">
            <div class="card mb-3">
                <div class="row g-0">
                    <div class="col-md-4">
                    <img src="{youngestGame.main_image}" class="img-fluid rounded-start img_card" alt="...">
                    </div>
                    <div class="col-md-8">
                    <div class="card-body">
                        <h5 class="card-title">Card title</h5>
                        <p class="card-text">This is a wider card with supporting text below as a natural lead-in to additional content. This content is a little bit longer.</p>
                        <p class="card-text">
                            <small class="text-body-secondary">Last updated {timeSinceUpdate}</small>
                        </p>
                    </div>
                    </div>
                </div>
            </div>  
        </div>
    </div>
</div>
