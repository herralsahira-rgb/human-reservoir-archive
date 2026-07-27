// ---------------------------------------------------------------------------
// HIDDEN COMMERCE LAYER
// ---------------------------------------------------------------------------
// Replace SHOPIFY_CHECKOUT_URL with a real Shopify checkout / cart permalink,
// or swap initiateCheckout() for a Shopify Storefront API mutation.
// The UI never references Shopify by name — the handoff stays classified.
// ---------------------------------------------------------------------------

export const SHOPIFY_CHECKOUT_URL = 'https://your-shopify-checkout-url-here'

/**
 * Build a checkout URL for a given object. By default this returns the
 * placeholder endpoint. When wiring real commerce, append a variant id /
 * cart permalink here, e.g. `${domain}/cart/${variantId}:1`.
 */
export function buildCheckoutUrl(objectId: string): string {
  if (!SHOPIFY_CHECKOUT_URL || SHOPIFY_CHECKOUT_URL.includes('your-shopify')) {
    return SHOPIFY_CHECKOUT_URL
  }
  const url = new URL(SHOPIFY_CHECKOUT_URL)
  url.searchParams.set('ref', objectId)
  // bypass storefront password gate when present
  url.searchParams.set('channel', 'online_store')
  return url.toString()
}

/**
 * Perform the redirect. Handles being rendered inside an iframe (preview).
 */
export function initiateCheckout(objectId: string): void {
  const target = buildCheckoutUrl(objectId)
  if (typeof window === 'undefined') return

  // Not configured yet — fail quietly so the demo never 404s.
  if (target.includes('your-shopify')) {
    console.log('[v0] checkout handoff (placeholder):', objectId, '->', target)
    return
  }

  if (window.self !== window.top) {
    window.open(target, '_blank', 'noopener,noreferrer')
  } else {
    window.location.href = target
  }
}
