import { supabase } from '#lib/supabaseClient.js';

export async function load({ params }) {

    const { data, error: dbError } = await supabase
        .from("Games")
        .select("*")
        .eq("id", params.id)
        .single();

    return {
        game: data
    };
}