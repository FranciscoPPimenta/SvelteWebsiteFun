<script lang="ts">
    import { onMount } from 'svelte';
    import { isLoggedIn, loginUser, confirmUser, signUpUser, sendResetLink} from '#lib/auth.js';
    import "./home.css";
    import "./mobile_main.css";
    import { supabase } from '#lib/supabaseClient.js';
    import { goto } from '$app/navigation';
    import { slide } from 'svelte/transition';
    import type { User } from '@supabase/supabase-js';

    let login = $state(true);
    let register = $state(false);
    let forgot = $state(false);
    let rememberMe = $state(false);
    let loggedIn = $state<{ session: boolean; user: User | null } | null>(null);
    let email = $state(''), password = $state(''),displayName = $state('');
    let errorMessage = $state("");
    let resultLogin = $state<{ success: boolean; message: string } | null>(null);
    let resultForgot = $state<{ success: boolean; message: string} | null>(null);
    let waitingConfirmation = $state(false);
    let code = $state("");

    let passwordRequirements = $derived([
        {
            label: "At least 8 characters",
            valid: password.length >= 8
        },
        {
            label: "At least one uppercase letter",
            valid: /[A-Z]/.test(password)
        },
        {
            label: "At least one lowercase letter",
            valid: /[a-z]/.test(password)
        },
        {
            label: "At least one number",
            valid: /[0-9]/.test(password)
        },
        {
            label: "At least one special character",
            valid: /[^A-Za-z0-9\s]/.test(password)
        }
    ]);

    let passwordValid = $derived(
        passwordRequirements.every(req => req.valid)
    );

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

        if (loggedIn.session) {
            await goto('/app/account');
        }
    }

    async function handleLogin() {
        resultLogin = await loginUser(email, password, rememberMe);

        if(resultLogin.success) await goto('/app/account');
    }

    async function handleRegister() {
        const result = await signUpUser(email, password,displayName);
        console.log(result.message);

        if (!result.success) {
            errorMessage = result.message;
            return;
        }

        if (result.confirmed) {
            await goto('/app');
            return;
        }

        waitingConfirmation = true;
        console.log(errorMessage);
        return;
    }

    async function handleForgot(){
        resultForgot = await sendResetLink(email);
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
        {#if resultLogin?.success === false }
            <div class="alert alert-danger" role="alert">
                {resultLogin?.message}
            </div>
        {/if}
        {#if resultForgot?.success === false }
            <div class="alert alert-danger" role="alert">
                {resultForgot?.message}
            </div>
        {:else if resultForgot?.success === true}
            <div class="alert alert-danger" role="alert">
                {resultForgot?.message}
            </div>
        {/if}
        {#if login}
        <div id="login" transition:slide={{ duration: login ? 1200 : 600 }}>
            <div class="mb-3">
                <label for="emailInput" class="form-label">Username or Email:</label>
                <input type="email" bind:value={email} class="form-control" id="emailInput" aria-describedby="emailHelp">
                <div id="emailHelp" class="form-text">Personal info is saved in a Secure RLS database</div>
            </div>
            <div class="mb-3">
                <label for="passwordInput" class="form-label">Password:</label>
                <input type="password" bind:value={password} class="form-control" id="passwordInput" aria-describedby="passwordHelp">
                <div id="passwordHelp" class="form-text">DO NOT share your password! We NEVER ask for it!</div>
                <a href="#" onclick={()=> {forgot = !forgot; login = !login}} aria-label="forgot">Forgot my password</a>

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
            <a href="#" onclick={()=> {register = !register; login = !login}} aria-label="register">Don't have an account? Sign up today!</a>
        </div>
        {/if}
        {#if register}
        <div id="register" transition:slide={{ duration: register ? 1200 : 600 }}>
            {#if waitingConfirmation}
                <div class="verification-container">
                    <div class="verification-icon">
                        <i class="fa-solid fa-shield-halved"></i>
                    </div>

                    <h2>Verify your email</h2>

                    <p class="verification-description">
                        Enter the 8-digit verification code sent to
                        <strong>{email}</strong>
                    </p>

                    <div class="otp-container">
                        <input
                            class="otp-input"
                            type="text"
                            inputmode="numeric"
                            autocomplete="one-time-code"
                            maxlength="8"
                            aria-label="8-digit verification code"
                            bind:value={code}
                            oninput={() => {
                                code = code.replace(/\D/g, '').slice(0, 8);
                            }}

                        />

                        <div class="otp-boxes" aria-hidden="true">
                            {#each Array(8) as _, i}
                                <div
                                    class="otp-box"
                                    class:filled={code.length > i}
                                    class:active={code.length === i}
                                >
                                    {code[i] || ''}
                                </div>
                            {/each}
                        </div>
                    </div>

                    <button
                        type="button"
                        class="btn btn-primary w-100 mt-4"
                        onclick={handleConfirmation}
                        disabled={!email || code.length !== 8}
                    >
                        Verify Email
                    </button>
                </div>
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
                    <div id="passwordHelp" class="form-text">
                        <div class="password-requirements mt-2">
                            <small class="fw-semibold">Password requirements:</small>

                            <ul class="list-unstyled mb-0 mt-1">
                                {#each passwordRequirements as requirement}
                                    <li
                                        class:text-success={requirement.valid}
                                        class:text-danger={!requirement.valid && password.length > 0}
                                        class:text-secondary={password.length === 0}
                                    >
                                        <i class="fa-solid fa-fw"
                                            class:fa-circle-check={requirement.valid}
                                            class:fa-circle-xmark={!requirement.valid}
                                        ></i>

                                        {requirement.label}
                                    </li>
                                {/each}
                            </ul>
                        </div>
                    </div>
                </div>
                <div class="mb-3 d-flex align-items-end">
                    <button type="button" class="btn btn-primary ms-auto"
                        onclick={() => handleRegister()}
                        disabled={!passwordValid || !email || !displayName}>
                        Sign Up
                    </button>
                </div>
                <a href="#" onclick={()=> {login = !login; register = !register}} aria-label="register">Already have an account? Log back in!</a>
            {/if}
        </div>
        {/if}
        {#if forgot}
        <div id="forgot" transition:slide={{ duration: forgot ? 1200 : 600 }}>
            <div class="mb-3">
                <label for="emailInput" class="form-label">Username or Email:</label>
                <input type="email" bind:value={email} class="form-control" id="emailInput" aria-describedby="emailHelp">
                <div id="emailHelp" class="form-text">Personal info is saved in a Secure RLS database</div>
            </div>
            <div class="mb-3 d-flex align-items-end">
                <button type="button" class="btn btn-primary ms-auto"
                    onclick={() => handleForgot()}
                    disabled={!email}>
                    Forgot Password
                </button>
            </div>
            <a href="#" onclick={()=> {forgot = !forgot;login = !login}} aria-label="login">Remember? Back to Log in!</a>
        </div>
        {/if}
    </form>
</div>
