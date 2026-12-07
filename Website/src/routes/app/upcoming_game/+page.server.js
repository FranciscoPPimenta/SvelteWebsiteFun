import { supabase } from "#lib/supabaseClient.js";

export async function load() {
  const { data: game, error } = await supabase
    .from("upcoming_game")
    .select("*")

  if (error) {
    throw error;
  }

    console.log(game);


  return {
    game: game[0] || null,
  };

}