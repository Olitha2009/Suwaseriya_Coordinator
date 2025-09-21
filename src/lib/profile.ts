import { supabase } from "@/lib/supabase";

export async function ensureUserProfile() {
  const { data: userData, error: userErr } = await supabase.auth.getUser();
  if (userErr) return { ok: false, error: userErr } as const;
  const user = userData.user;
  if (!user) return { ok: false, error: new Error("No active session") } as const;
  const email = user.email ?? undefined;
  const { error } = await supabase.from("profiles").upsert({ id: user.id, email });
  if (error) return { ok: false, error } as const;
  return { ok: true } as const;
}


