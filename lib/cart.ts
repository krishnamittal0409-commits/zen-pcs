import type { SupabaseClient } from "@supabase/supabase-js";

export interface CartAddPayload {
  userId: string;
  name: string;
  price: number;
  image?: string | null;
  quantity?: number;
  maxStock?: number;
}

export interface CartAddResult {
  ok: boolean;
  error?: string;
  capped?: boolean;
}

/**
 * Adds an item to `cart_items` or increments its quantity if an identical
 * item name already exists in the user's cart, optionally enforcing `maxStock`.
 */
export async function addOrIncrementCartItem(
  supabase: SupabaseClient,
  payload: CartAddPayload
): Promise<CartAddResult> {
  const qty = Math.max(1, payload.quantity ?? 1);

  const { data: existing, error: fetchError } = await supabase
    .from("cart_items")
    .select("id, quantity")
    .eq("user_id", payload.userId)
    .eq("name", payload.name)
    .maybeSingle();

  if (fetchError) {
    return { ok: false, error: fetchError.message };
  }

  if (existing) {
    if (payload.maxStock !== undefined && existing.quantity >= payload.maxStock) {
      return {
        ok: false,
        capped: true,
        error: `Maximum available stock (${payload.maxStock}) already in cart.`,
      };
    }

    const nextQty =
      payload.maxStock !== undefined
        ? Math.min(payload.maxStock, existing.quantity + qty)
        : existing.quantity + qty;

    const { error: updateError } = await supabase
      .from("cart_items")
      .update({ quantity: nextQty })
      .eq("id", existing.id);

    if (updateError) {
      return { ok: false, error: updateError.message };
    }
    return { ok: true };
  }

  const safeQty =
    payload.maxStock !== undefined ? Math.min(payload.maxStock, qty) : qty;

  const { error: insertError } = await supabase.from("cart_items").insert({
    user_id: payload.userId,
    name: payload.name,
    price: payload.price,
    image: payload.image ?? null,
    quantity: safeQty,
  });

  if (insertError) {
    if (insertError.message?.toLowerCase().includes("image")) {
      const { error: fallbackError } = await supabase.from("cart_items").insert({
        user_id: payload.userId,
        name: payload.name,
        price: payload.price,
        quantity: safeQty,
      });
      if (fallbackError) {
        return { ok: false, error: fallbackError.message };
      }
      return { ok: true };
    }
    return { ok: false, error: insertError.message };
  }
  return { ok: true };
}
