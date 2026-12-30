<script lang="ts">
    import "./home.css";
    import "./mobile_main.css";
    import { onMount } from "svelte";
    import { isLoggedIn } from "#lib/auth.js";
    import type { User } from "@supabase/supabase-js";

    let loggedIn = $state<{ session: boolean; user: User | null } | null>(null);
    let profilePicture = $state("/imgs/default-profile.png");
    let fileInput: HTMLInputElement;
    let user = $state<User|null>(null);  
      

    function changePicture(event: Event) {
        const input = event.target as HTMLInputElement;
        const file = input.files?.[0];

        if (file) {
            profilePicture = URL.createObjectURL(file);
        }
    }

    let creationDate = $derived(
        user?.created_at
            ? new Date(user.created_at).toLocaleDateString('en-GB', {
                day: 'numeric',
                month: 'long',
                year: 'numeric'
            })
            : ''
    );

    onMount(async () => {
        loggedIn = await isLoggedIn();
        user = loggedIn.user;
        let creationDate = $derived(
            user?.created_at
                ? new Date(user.created_at).toLocaleDateString('en-GB', {
                    day: 'numeric',
                    month: 'long',
                    year: 'numeric'
                })
                : ''
        );
    });

</script>

<div class="account-container">

    <!-- LEFT COLUMN -->
    <div class="profile-column">

        <!-- 1 - Profile picture -->
        <div class="profile-picture-container">
            <img
                src={profilePicture}
                alt="Profile"
                class="profile-picture"
            >

            <button
                type="button"
                class="change-picture"
                aria-label="Change profile picture"
                onclick={() => fileInput.click()}
            >
                <i class="fa-solid fa-camera"></i>
            </button>

            <input
                type="file"
                accept="image/*"
                bind:this={fileInput}
                onchange={changePicture}
                hidden
            >
        </div>

        <!-- 2 - Account information -->
        <div class="profile-info shadow-sm">
            <h3>{user?.user_metadata.display_name}</h3>

            <div class="user-status">
                <span class="status-dot"></span>
                Online
            </div>

            <hr>

            <div>
                <small class="text-muted">Member since</small>
                <p>{creationDate}</p>
            </div>
        </div>

    </div>

    <!-- RIGHT COLUMN -->
    <div class="account-content shadow-sm">

        <h3>My Profile</h3>

        <!-- 3.1 - Friends -->
        <div class="account-section">

            <div class="section-header">
                <h5>
                    <i class="fa-solid fa-user-group"></i>
                    Friends
                </h5>

                <button class="btn btn-primary btn-sm">
                    Add Friend
                </button>
            </div>

            <hr>

            <div class="friends-list">
                <p class="text-muted">No friends yet.</p>
            </div>

        </div>

        <!-- 3.2 - Favourite games -->
        <div class="account-section">

            <div class="section-header">
                <h5>
                    <i class="fa-solid fa-heart"></i>
                    Favourite Games
                </h5>

                <a href="/app/games" class="btn btn-primary btn-sm">
                    Browse Games
                </a>
            </div>

            <hr>

            <div class="favourite-games">
                <p class="text-muted">No favourite games yet.</p>
            </div>

        </div>

    </div>

</div>