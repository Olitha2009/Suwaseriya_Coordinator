import { supabase } from "@/lib/supabase";

export async function checkSupabaseConnection() {
  try {
    const { error } = await supabase.from("profiles").select("id").limit(1);
    if (error) return { ok: false, error };
    return { ok: true };
  } catch (error) {
    return { ok: false, error } as const;
  }
}


