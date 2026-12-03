import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";

export async function createClient(bearerToken?: string) {
  const cookieStore = await cookies();

  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL ||
      "https://uwazavbrkjdtxbpdsnen.supabase.co",
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
      "sb_publishable_PLDfemiab7FPQQFlwOV62w_t605qyOP",
    {
      ...(bearerToken
        ? { global: { headers: { Authorization: `Bearer ${bearerToken}` } } }
        : {}),
      cookies: {
        getAll() {
          return cookieStore.getAll();
        },
        setAll(cookiesToSet) {
          try {
            cookiesToSet.forEach(({ name, value, options }) =>
              cookieStore.set(name, value, options)
            );
          } catch {
            // Called from a Server Component — ignore, middleware handles refresh
          }
        },
      },
    }
  );
}
