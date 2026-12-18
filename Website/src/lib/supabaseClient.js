import { createClient } from "@supabase/supabase-js";

import {
    PUBLIC_SUPABASE_URL,
    PUBLIC_SUPABASE_PUBLISHABLE_KEY
} from "$app/env/public";

const browser = typeof window !== "undefined";

/** @type {Pick<Storage, 'getItem' | 'setItem' | 'removeItem'>} */

const storage = {
    getItem(key) {
        return sessionStorage.getItem(key) ?? localStorage.getItem(key);
    },

    setItem(key, value) {
        const preference = sessionStorage.getItem("rememberMe");

        const remember = preference === "true" ||
            (preference === null && localStorage.getItem(key) !== null);
            console.log(remember);

        if (remember) {
            sessionStorage.removeItem(key);
            localStorage.setItem(key, value);
        } else {
            localStorage.removeItem(key);
            sessionStorage.setItem(key, value);
        }
    },

    removeItem(key) {
        localStorage.removeItem(key);
        sessionStorage.removeItem(key);
    }
};

export const supabase = createClient(
    PUBLIC_SUPABASE_URL,
    PUBLIC_SUPABASE_PUBLISHABLE_KEY,
    {
        auth: {
            persistSession: browser,
            autoRefreshToken: browser,
            storage: browser ? storage : undefined
        }
    }
);