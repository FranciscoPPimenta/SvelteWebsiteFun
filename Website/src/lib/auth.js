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

    return { session: !!session, user: session?.user ?? null};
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

/**
 * @param {string} email
*/

export async function sendResetLink(email) {
    console.log("Received email:", email);

    if (!email?.trim()) {
        return {
            success: false,
            message: "Please enter your email address."
        };
    }

    const { error } = await supabase.auth.resetPasswordForEmail(
        email.trim(),
        {
            redirectTo: `${window.location.origin}/app/reset_password`
        }
    );

    if (error) {
        return { success: false, message: error.message };
    }

    return { success: true, message: "Email sent if there's an account with this email!" };
}

/**
 * 
 * @param {string} password 
 */

export async function saveNewPassword(password) {
  const { error } = await supabase.auth.updateUser({ password })

  if (error) {
    console.error('Could not update password:', error.message)

    return{
        success: false,
        message: error.message
    }
  }

  return {
    success: true,
    message: "Password changed successfully! Try logging back in!"
  }
}
