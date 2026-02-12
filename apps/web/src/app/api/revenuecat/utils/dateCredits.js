import sql from "@/app/api/utils/sql";

export const REQUIRED_CENTS = 3000;

function safeNumber(v) {
  const n = Number(v);
  return Number.isFinite(n) ? n : null;
}

/**
 * Apply a single date-credit purchase idempotently.
 *
 * Idempotency keys:
 * - revenuecatEventId stored as meta.revenuecat_event_id
 * - transactionId stored as meta.revenuecat_transaction_id
 */
export async function applyDateCreditPurchase({
  userId,
  revenuecatEventId,
  transactionId,
  rawEvent,
  productId,
}) {
  const uid = safeNumber(userId);
  if (!Number.isFinite(uid)) {
    throw new Error("applyDateCreditPurchase requires a numeric userId");
  }

  // Ensure wallet exists
  await sql`
    INSERT INTO date_credit_wallets (user_id)
    VALUES (${uid})
    ON CONFLICT (user_id)
    DO NOTHING
  `;

  // Normalize/cast-able values for SQL.
  const eventIdText =
    revenuecatEventId != null ? String(revenuecatEventId) : null;
  const txnIdText = transactionId != null ? String(transactionId) : null;
  const productIdText = productId != null ? String(productId) : null;

  // If rawEvent is already json-ish, keep it. If it's a string, store it as text.
  let rawJsonString = "{}";
  try {
    rawJsonString = JSON.stringify(rawEvent || {});
  } catch {
    rawJsonString = "{}";
  }

  // Ledger insert + wallet increment as one atomic statement.
  const rows = await sql`
    WITH already AS (
      SELECT 1 AS exists
      FROM date_credit_ledger
      WHERE user_id = ${uid}
        AND action = 'PURCHASE'
        AND (
          (${eventIdText}::text IS NOT NULL AND (meta->>'revenuecat_event_id') = ${eventIdText}::text)
          OR
          (${txnIdText}::text IS NOT NULL AND (meta->>'revenuecat_transaction_id') = ${txnIdText}::text)
        )
      LIMIT 1
    ),
    ins AS (
      INSERT INTO date_credit_ledger (user_id, match_id, action, amount_cents, meta)
      SELECT
        ${uid},
        NULL,
        'PURCHASE',
        ${REQUIRED_CENTS},
        jsonb_build_object(
          'source', 'revenuecat',
          'revenuecat_event_id', ${eventIdText}::text,
          'revenuecat_transaction_id', ${txnIdText}::text,
          'product_id', ${productIdText}::text,
          'raw', ${rawJsonString}::jsonb
        )
      WHERE NOT EXISTS (SELECT 1 FROM already)
      RETURNING 1 AS inserted
    )
    UPDATE date_credit_wallets
    SET balance_cents = balance_cents + ${REQUIRED_CENTS},
        updated_at = now()
    WHERE user_id = ${uid}
      AND EXISTS (SELECT 1 FROM ins)
    RETURNING true AS did_apply
  `;

  const didApply = Boolean(rows?.[0]?.did_apply);

  if (!didApply) {
    return { ok: true, alreadyApplied: true };
  }

  return { ok: true, alreadyApplied: false };
}
