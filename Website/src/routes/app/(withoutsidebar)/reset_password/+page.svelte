<script lang="ts">
    import { saveNewPassword, loginUser, sendResetLink } from '#lib/auth.js';
    import "./home.css";
    import "./mobile_main.css";
    import { goto } from '$app/navigation';
    import { slide } from 'svelte/transition';


    let password = $state(''),confirmPassword = $state(''),email = $state('');
    let resultForgot = $state<{ success: boolean; message: string} | null>(null);
    let waitingConfirmation = $state(false);
    let rememberMe = $state(false);
    let resultLogin = $state<{ success: boolean; message: string } | null>(null);
    let login = $state(true);
    let forgot = $state(false);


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
        },
        {
            label: "Both passwords are the same",
            valid: confirmPassword == password && confirmPassword != ''
        }
    ]);

    let passwordValid = $derived(
        passwordRequirements.every(req => req.valid)
    );

    async function handleRegister() {
        resultForgot = await saveNewPassword(password);
        password = '';
        if(resultForgot.success === true){
            console.log("sexo");
            waitingConfirmation = true;
        }
    }

    async function handleLogin() {
        resultLogin = await loginUser(email, password, rememberMe);

        if(resultLogin?.success) await goto('/app/account');
    }

    async function handleForgot(){
        resultForgot = await sendResetLink(email);
        
    }

</script>

<div class="container-fluid" id="reg_place">
    <form class="formLogin">
        {#if resultForgot?.success === false }
            <div class="alert alert-danger" role="alert">
                {resultForgot?.message}
            </div>
        {:else if resultForgot?.success === true}
            <div class="alert alert-success" role="alert">
                {resultForgot?.message}
            </div>
        {/if}
        <div id="register">
            {#if !waitingConfirmation}
                <div class="mb-3">
                    <label for="passwordInput" class="form-label">New Password:</label>
                    <input type="password" bind:value={password} class="form-control" id="passwordInput" aria-describedby="passwordHelp">
                </div>
                <div class="mb-3">
                    <label for="confirmpasswordInput" class="form-label">Confirm New Password:</label>
                    <input type="password" bind:value={confirmPassword} class="form-control" id="confirmpasswordInput" aria-describedby="confirmpasswordHelp">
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
                <div class="mb-3 d-flex">
                    <button type="button" class="btn btn-primary"
                        onclick={() => handleRegister()}
                        disabled={!passwordValid}>
                        Change Password
                    </button>
                </div>
            {:else}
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
            {/if}
        </div>
    </form>
</div>
