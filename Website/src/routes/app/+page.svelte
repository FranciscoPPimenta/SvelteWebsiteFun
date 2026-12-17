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
    <div class="row row-cols-1 row-cols-md-2 g-4">
        <div class="col">
            <div class="card mb-3">
                <div class="row g-0">
                    <div class="col-md-4">
                    <img src="/imgs/pexels-talhariaz-2409566.jpg" class="img-fluid rounded-start img_card" alt="...">
                    </div>
                    <div class="col-md-8">
                        <div class="card-body">
                            <h3 class="card-title">Games</h3>
                            <p class="card-text">This is a wider card with supporting text below as a natural lead-in to additional content. This content is a little bit longer.</p>
                            <div class="d-flex justify-content-between align-items-end">
                                <small class="text-body-secondary">
                                    Last updated {timeSinceUpdate}
                                </small>
                                <a href="/app/games" type="button" class="btn btn-warning">
                                    Check them out! 
                                    <i class="fa-solid fa-chevron-right"></i>
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        <div class="col">
            <div class="card mb-3">
                <div class="row g-0">
                    <div class="col-md-4">
                        <img src="/imgs/pexels-ian-panelo-5491026.jpg" class="img-fluid rounded-start img_card" alt="...">
                    </div>
                    <div class="col-md-8">
                        <div class="card-body">
                            <h3 class="card-title">Calculators</h3>
                            <p class="card-text">This is a wider card with supporting text below as a natural lead-in to additional content. This content is a little bit longer.</p>
                            <div class="d-flex justify-content-between align-items-end">
                                <small class="text-body-secondary">
                                    Last updated {timeSinceUpdate}
                                </small>
                                <a href="/app/tools/calculator/" type="button" class="btn btn-info">
                                    Let's see how to improve! <i class="fa-solid fa-chevron-right"></i>
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        <div class="col">
            <div class="card mb-3">
                <div class="row g-0">
                    <div class="col-md-4">
                        <img src={youngestGame?.main_image ?? ''} class="img-fluid rounded-start img_card" alt="">
                    </div>
                    <div class="col-md-8">
                        <div class="card-body">
                            <h3 class="card-title">Newest Game - {youngestGame?.name ?? 'Unknown'} </h3>
                            <p class="card-text">This is a wider card with supporting text below as a natural lead-in to additional content. This content is a little bit longer.</p>
                            <div class="d-flex justify-content-between align-items-end">
                                <small class="text-body-secondary">
                                    Last updated {timeSinceUpdate}
                                </small>
                                <a href="/app/game/{youngestGame?.id}" type="button" class="btn btn-success">
                                    Check this out! <i class="fa-solid fa-chevron-right"></i>
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>  
        </div>
        <div class="col">
            <div class="card mb-3">
                <div class="row g-0">
                    <div class="col-md-4">
                        <img src={data.upcoming?.[0]?.main_image ?? ''} class="img-fluid rounded-start img_card" alt="">
                    </div>
                    <div class="col-md-8">
                        <div class="card-body">
                            <h3 class="card-title">Upcoming Game - {data.upcoming?.[0]?.game_name ?? 'Unknown'}</h3>
                            <p class="card-text">This is a wider card with supporting text below as a natural lead-in to additional content. This content is a little bit longer.</p>
                            <div class="d-flex justify-content-between align-items-end">
                                <small class="text-body-secondary">
                                    Last updated {timeSinceUpdate}
                                </small>
                                <a href="/app/upcoming_game" type="button" class="btn btn-primary">
                                    What's to come?! <i class="fa-solid fa-chevron-right"></i>
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>  
        </div>
    </div>
</div>
