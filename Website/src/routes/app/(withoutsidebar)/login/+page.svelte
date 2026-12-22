<script lang="ts">
    import { onMount } from 'svelte';
    import { isLoggedIn, loginUser, confirmUser, signUpUser } from '#lib/auth.js';
    import "./home.css";
    import "./mobile_main.css";
    import { supabase } from '#lib/supabaseClient.js';
    import { goto } from '$app/navigation';

    let hide = $state(true);
    let rememberMe = $state(false);
    let loggedIn = $state(false);
    let email = $state(''), password = $state(''),displayName = $state('');
    let errorMessage = $state("");
    let resultLogin = $state<{ success: boolean; message: string } | null>(null);
    let waitingConfirmation = $state(false);
    let code = $state("");


    onMount(() => {
        checkLogin();

        const { data: { subscription } } =
            supabase.auth.onAuthStateChange((event, session) => {
                if (
                    event === 'SIGNED_IN' &&
                    waitingConfirmation &&
                    session?.user.email_confirmed_at &&
                    session.user.email === email.trim().toLowerCase()
                ) {
                    waitingConfirmation = false;
                    goto('/app');
                }
            });

        return () => subscription.unsubscribe();
    });

    async function checkLogin() {
        loggedIn = await isLoggedIn();
    }

    async function handleLogin() {
        resultLogin = await loginUser(email, password, rememberMe);

        if(resultLogin.success) await goto('/app/account');
    }

    async function handleRegister() {
        const result = await signUpUser(email, password,displayName);

        if (!result.success) {
            errorMessage = result.message;
            return;
        }

        if (result.confirmed) {
            await goto('/app');
            return;
        }

        waitingConfirmation = true;
    }

    async function handleConfirmation() {
        const result = await confirmUser(email, code);

        if (result.success) {
            goto('/app/games');
        } else {
            errorMessage = result.message;
        }
    }
</script>

<div class="container-fluid" id="reg_place">
    <form class="formLogin">
        {#if resultLogin?.success === false}
            <div class="alert alert-danger" role="alert">
                {resultLogin.message}
            </div>
        {/if}
        <div id="login" class:d-none={!hide}>
            <div class="mb-3">
                <label for="emailInput" class="form-label">Username or Email:</label>
                <input type="email" bind:value={email} class="form-control" id="emailInput" aria-describedby="emailHelp">
                <div id="emailHelp" class="form-text">Personal info is saved in a Secure RLS database</div>
            </div>
            <div class="mb-3">
                <label for="passwordInput" class="form-label">Password:</label>
                <input type="password" bind:value={password} class="form-control" id="passwordInput" aria-describedby="passwordHelp">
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
                    onclick={() => handleLogin()}>
                    Sign In
                </button>
            </div>
            <a href="#" onclick={()=> hide = !hide} aria-label="register">Don't have an account? Sign up today!</a>
        </div>
        <div id="register" class:d-none={hide}>
            {#if waitingConfirmation}
                <input
                    type="text"
                    class="form-control mb-3"
                    placeholder="Verification code"
                    inputmode="numeric"
                    autocomplete="one-time-code"
                    bind:value={code}
                />
                {#if errorMessage}
                    <div class="alert alert-danger">
                        {errorMessage}
                    </div>
                {/if}

                <button
                    class="btn btn-primary"
                    onclick={handleConfirmation}
                    disabled={!email || !code}
                >
                    Confirm account
                </button>
            {:else}
                <div class="mb-3">
                    <label for="emailInput" class="form-label">Email:</label>
                    <input type="email" bind:value={email} class="form-control" id="emailInput" aria-describedby="emailHelp">
                    <div id="emailHelp" class="form-text">Personal info is saved in a Secure RLS database</div>
                </div>
                <div class="mb-3">
                    <label for="usernameInput" class="form-label">Username:</label>
                    <input type="text" bind:value={displayName} class="form-control" id="usernameInput" aria-describedby="usernameHelp">
                    <div id="usernameHelp" class="form-text">Display Name for people to find you</div>
                </div>
                <div class="mb-3">
                    <label for="passwordInput" class="form-label">Password:</label>
                    <input type="password" bind:value={password} class="form-control" id="passwordInput" aria-describedby="passwordHelp">
                    <div id="passwordHelp" class="form-text">DO NOT share your password! We NEVER ask for it!</div>
                </div>
                <div class="mb-3 d-flex align-items-end">
                    <button type="button" class="btn btn-primary ms-auto"
                        onclick={() => handleRegister()}>
                        Sign Up
                    </button>
                </div>
                <a href="#" onclick={()=> hide = !hide} aria-label="register">Already have an account? Log back in!</a>
            {/if}
        </div>
    </form>
</div>
