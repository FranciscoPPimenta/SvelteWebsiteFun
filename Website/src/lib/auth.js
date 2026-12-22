import { supabase } from '#lib/supabaseClient.js';

/**
 * 
 * @param {string} email 
 * @param {string} password 
 */

export async function loginUser(email, password, rememberMe = false) {
    sessionStorage.setItem("rememberMe", String(rememberMe));
    console.log(rememberMe);
    const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password
    });

    if (error) {
        console.error(error.message);
        return {success: false, message:"Email and Password combination is incorrect"};
    }

    return {success: true, message:""};
}

/**
 * 
 * @param {string} email 
 * @param {string} password 
 * @param {string} displayName
 */

export async function signUpUser(email, password,displayName) {
    const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
            data:{
                display_name: displayName,
            },
            emailRedirectTo: `${window.location.origin}/app/games`
        }
    });

    if (error) {
        console.error(error.message);
        return { success: false, message: error.message };
    }

    return {
        success: true,
        confirmed: !!data.session,
        message: "Please check your email to confirm your account."
    };
}

export async function logoutUser() {
    return await supabase.auth.signOut();
}

export async function isLoggedIn() {
    const { data: { session } } = await supabase.auth.getSession();

    return !!session;
}

/**
 * @param {string} email
 * @param {string} code
 */
export async function confirmUser(email, code) {
    const { data, error } = await supabase.auth.verifyOtp({
        email,
        token: code,
        type: 'email'
    });

    if (error) {
        return {
            success: false,
            message: "Invalid or expired verification code."
        };
    }

    return {
        success: true,
        message: ""
    };
}