import { createClient } from "@supabase/supabase-js";

import {
    PUBLIC_SUPABASE_URL,
    PUBLIC_SUPABASE_PUBLISHABLE_KEY
} from "$app/env/public";

console.log("SUPABASE URL:", PUBLIC_SUPABASE_URL);
console.log("SUPABASE KEY EXISTS:", !!PUBLIC_SUPABASE_PUBLISHABLE_KEY);

export const supabase = createClient(
    PUBLIC_SUPABASE_URL,
    PUBLIC_SUPABASE_PUBLISHABLE_KEY
);