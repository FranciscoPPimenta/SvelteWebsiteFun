<script>
    import { onMount } from 'svelte';
    import { isLoggedIn, loginUser, logoutUser } from '#lib/auth.js';
    import './home.css';

    let hide = $state(true);
    let rememberMe = $state(false);
    let loggedIn = $state(false);
    let email = $state(''), password = $state('');
    
    onMount(async () => {
        loggedIn = await isLoggedIn();
    });
</script>

<div class="container-fluid" id="reg_place">
    <form class="formLogin">
        
        <div id="login" class:d-none={!hide}>
            <div class="mb-3">
                <label for="emailInput" class="form-label">Username or Email:</label>
                <input type="email" class="form-control" id="emailInput" aria-describedby="emailHelp">
                <div id="emailHelp" class="form-text">Personal info is saved in a Secure RLS database</div>
            </div>
            <div class="mb-3">
                <label for="passwordInput" class="form-label">Password:</label>
                <input type="password" class="form-control" id="passwordInput" aria-describedby="passwordHelp">
                <div id="passwordHelp" class="form-text">DO NOT share your password! We NEVER ask for it!</div>
            </div>
            <div class="mb-3 d-flex align-items-end">
                <div class="form-check">
                    <input class="form-check-input" type="checkbox"
                        id="rememberMe" bind:checked={rememberMe}>
                    <label class="form-check-label" for="rememberMe">
                        Remember me
                    </label>
                </div>
                <button type="button" class="btn btn-primary ms-auto"
                    onclick={() => loginUser(email, password, rememberMe)}>
                    Teste
                </button>
            </div>
            <a href="#" onclick={()=> hide = !hide} aria-label="register">Don't have an account? Sign up today!</a>
        </div>
        <div id="register" class:d-none={hide}>
            <div class="mb-3">
                <label for="emailInput" class="form-label">Username or Email:</label>
                <input type="email" class="form-control" id="emailInput" aria-describedby="emailHelp">
                <div id="emailHelp" class="form-text">Personal info is saved in a Secure RLS database</div>
            </div>
            <div class="mb-3">
                <label for="passwordInput" class="form-label">Password:</label>
                <input type="password" class="form-control" id="passwordInput" aria-describedby="passwordHelp">
                <div id="passwordHelp" class="form-text">DO NOT share your password! We NEVER ask for it!</div>
            </div>
            <div class="mb-3 d-flex align-items-end">
                <div class="form-check">
                    <input class="form-check-input" type="checkbox"
                        id="rememberMe" bind:checked={rememberMe}>
                    <label class="form-check-label" for="rememberMe">
                        Remember me
                    </label>
                </div>
                <button type="button" class="btn btn-primary ms-auto"
                    onclick={() => loginUser(email, password, rememberMe)}>
                    Teste
                </button>
            </div>
        </div>
    </form>
</div>
