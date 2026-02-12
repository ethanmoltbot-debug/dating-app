/**
 * APNs Notification Service Integration
 * Sends push notifications via custom APNs backend instead of Expo
 */

const APNS_SERVICE_URL = process.env.APNS_SERVICE_URL || 'http://localhost:3001';

/**
 * Send a notification via APNs
 */
export async function sendAPNsNotification({ deviceToken, title, body, customData, sound = 'default', badge = 1 }) {
  try {
    if (!deviceToken) {
      throw new Error('deviceToken is required');
    }

    const response = await fetch(`${APNS_SERVICE_URL}/api/notifications/send`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        deviceToken,
        title,
        body,
        customData,
        sound,
        badge,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      console.error('[APNS] Error sending notification:', data);
      throw new Error(data.error || 'Failed to send notification');
    }

    return { ok: true, data };
  } catch (error) {
    console.error('[APNS] Notification send failed:', error.message);
    throw error;
  }
}

/**
 * Send test notification (for debugging)
 */
export async function sendAPNsTestNotification(deviceToken) {
  try {
    const response = await fetch(`${APNS_SERVICE_URL}/api/notifications/test`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ deviceToken }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || 'Test notification failed');
    }

    return { ok: true, data };
  } catch (error) {
    console.error('[APNS] Test notification failed:', error.message);
    throw error;
  }
}

/**
 * Register device token with APNs service
 */
export async function registerDeviceWithAPNs({ userId, deviceToken, platform = 'ios', deviceName }) {
  try {
    const response = await fetch(`${APNS_SERVICE_URL}/api/devices/register`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        userId,
        deviceToken,
        platform,
        deviceName,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || 'Failed to register device');
    }

    return { ok: true, data };
  } catch (error) {
    console.error('[APNS] Device registration failed:', error.message);
    throw error;
  }
}
