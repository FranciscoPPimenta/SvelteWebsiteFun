<script>
    import { onMount } from 'svelte';
    import { isLoggedIn, loginUser } from '#lib/auth.js';
    import './home.css';

    let loggedIn = $state(false);
    let email = $state(''), password = $state('');
    
    onMount(async () => {
        loggedIn = await isLoggedIn();
    });
</script>

<input type="text" id="email" name="email" bind:value={email}>
<input type="password" id="password" name="password" bind:value={password}>
<button type="button" aria-label="65" onclick={()=>loginUser(email,password)}>Teste</button>


{#if loggedIn}
    Logged IN
{/if}