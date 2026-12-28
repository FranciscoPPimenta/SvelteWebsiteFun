<script lang="ts">
    import { loginUser, saveNewPassword } from '#lib/auth.js';
    import "./home.css";
    import "./mobile_main.css";
    import { goto } from '$app/navigation';

    let rememberMe = $state(false);
    let email = $state(''), password = $state(''),displayName = $state(''),confirmPassword = $state('');
    let errorMessage = $state("");
    let resultLogin = $state<{ success: boolean; message: string } | null>(null);
    let waitingConfirmation = $state(false);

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
        const result = await saveNewPassword(password);

        if (!result.success) {
            errorMessage = result.message;
            return;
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
            {/if}
        </div>
    </form>
</div>
