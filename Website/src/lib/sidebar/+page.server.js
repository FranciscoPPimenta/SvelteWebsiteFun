import { supabase } from "#lib/supabaseClient.js";

export async function load() {

  const [gamesResult, upcomingResult] = await Promise.all([
    supabase.from("Games").select("*").order("id", { ascending: true }),
    supabase.from("upcoming_game").select("*"),
  ]);

  if (gamesResult.error) throw gamesResult.error;
  if (upcomingResult.error) throw upcomingResult.error;

  return {
    games: gamesResult.data ?? [],
    upcoming: upcomingResult.data ?? [],
  };
}
