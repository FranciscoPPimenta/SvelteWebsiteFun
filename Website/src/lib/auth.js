import { supabase } from '#lib/supabaseClient.js';

/**
 * 
 * @param {string} email 
 * @param {string} password 
 */

export async function loginUser(email, password) {
    console.count("Login called");

    const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password
    });

    if (error) {
        console.error("Login error:", error.message);
        return;
    }

    console.log("Login successful:", data.user);
}

/**
 * 
 * @param {string} email 
 * @param {string} password 
 */

export async function signUpUser(email, password) {
    return await supabase.auth.signUp({
        email,
        password
    });
}

export async function logoutUser() {
    return await supabase.auth.signOut();
}

export async function isLoggedIn() {
    const { data: { session } } = await supabase.auth.getSession();

    return !!session;
}