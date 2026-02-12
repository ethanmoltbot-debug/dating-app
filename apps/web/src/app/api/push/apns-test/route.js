import sql from "@/app/api/utils/sql";
import { sendAPNsNotification } from "@/app/api/utils/apnsNotifications";

/**
 * GET /api/push/apns-test?userId=123&kind=match
 * Test APNs push notifications
 */
export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const userId = Number(searchParams.get("userId"));
    const kindRaw = String(searchParams.get("kind") || "").toLowerCase();
    const kind = ["like", "match", "message", "announcement"].includes(kindRaw)
      ? kindRaw
      : "announcement";

    if (!Number.isFinite(userId)) {
      return Response.json(
        { error: "userId must be a number" },
        { status: 400 },
      );
    }

    // Get user's device tokens
    const tokens = await sql`
      SELECT expo_push_token
      FROM user_push_tokens
      WHERE user_id = ${userId}
      ORDER BY updated_at DESC
      LIMIT 5
    `;

    const deviceTokens = (tokens || [])
      .map((r) => r?.expo_push_token)
      .filter((t) => typeof t === "string" && t.length);

    if (deviceTokens.length === 0) {
      return Response.json(
        { ok: false, error: "No push tokens registered for this user" },
        { status: 404 },
      );
    }

    // Build notification payload based on kind
    const payload =
      kind === "like"
        ? {
            title: "💬 New Like",
            body: "Someone likes your profile!",
            customData: { type: "like", userId: String(userId) },
          }
        : kind === "match"
          ? {
              title: "💕 It's a Match!",
              body: "You and someone are a match!",
              customData: { type: "match", userId: String(userId) },
            }
          : kind === "message"
            ? {
                title: "💌 New Message",
                body: "You have a new message!",
                customData: { type: "message", userId: String(userId) },
              }
            : {
                title: "🧪 Test Notification",
                body: "If you see this, APNs is working!",
                customData: { type: "announcement", userId: String(userId) },
              };

    // Send to each device
    const results = [];
    for (const token of deviceTokens) {
      try {
        const result = await sendAPNsNotification({
          deviceToken: token,
          ...payload,
          sound: "default",
          badge: 1,
        });
        results.push({
          token: token.slice(0, 10) + "...",
          ok: true,
          message: "Sent successfully",
        });
      } catch (error) {
        results.push({
          token: token.slice(0, 10) + "...",
          ok: false,
          error: error.message,
        });
      }
    }

    const successCount = results.filter((r) => r.ok).length;

    return Response.json({
      ok: successCount > 0,
      kind,
      totalDevices: deviceTokens.length,
      successCount,
      results,
    });
  } catch (error) {
    console.error("[APNS-TEST] Error:", error);
    return Response.json(
      { error: error.message || "Failed to send APNs test" },
      { status: 500 },
    );
  }
}
