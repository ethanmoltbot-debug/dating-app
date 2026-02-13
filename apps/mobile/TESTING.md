# APNs Local Testing Guide

This guide walks you through testing push notifications locally without needing TestFlight.

## Prerequisites

- iPhone with the dating app installed (via Expo CLI)
- APNs backend running: https://ready-swans-eat.loca.lt (public tunnel)
- Terminal access to run test script

## Quick Start

### 1️⃣ Run the App Locally

```bash
cd /Users/moltbot/Downloads/Extracted_anything/anything/apps/mobile
npx expo start --ios
```

This opens Expo Go on your iPhone. The app will start and you'll see the device token logged to the console.

### 2️⃣ Find Your Device Token

When the app launches, look at the console output (Metro terminal). You'll see:

```
🔔 ===== DEVICE TOKEN (for APNs testing) =====
Token: ExponentPushToken[xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx]
Copy this token and run: ./test-apns.sh <token>
==========================================
```

**Copy the token** (the entire `ExponentPushToken[...]` part).

### 3️⃣ Test Notifications

#### Option A: Test with the APNs Backend (Recommended)

```bash
cd /Users/moltbot/Downloads/Extracted_anything/anything/apps/mobile
./test-apns.sh "ExponentPushToken[your-token-here]"
```

This will:
1. Verify the APNs server is running
2. Register your device token
3. Send a test notification

You should see the notification appear on your iPhone within 2-3 seconds.

#### Option B: Quick Health Check (No Token Needed)

```bash
./test-apns.sh
```

This tests the APNs server without a device token. Useful for debugging server issues.

### 4️⃣ View Full Flow

The test script will:
- ✅ Check APNs server health
- ✅ Test the hardcoded test endpoint
- ✅ Register your device token with the APNs backend
- ✅ Send a real push notification

## What You Should See

| Step | Action | Result |
|------|--------|--------|
| 1 | Run `npx expo start --ios` | App launches, token logs to console |
| 2 | Copy device token from console | Token visible in Metro output |
| 3 | Run `./test-apns.sh <token>` | Test script runs, hits APNs backend |
| 4 | Notification arrives on iPhone | "Test Notification" badge appears |

## Troubleshooting

### "APNs server not responding"
- **Problem**: Tunnel is down or server crashed
- **Fix**: Restart the APNs server:
  ```bash
  cd /Users/moltbot/.openclaw/workspace/apns-notification-service
  npm start
  ```

### "No device token found"
- **Problem**: App didn't get permission or token generation failed
- **Fix**: 
  1. Check console for `[PUSH]` error messages
  2. Ensure notification permissions are granted on iPhone
  3. Restart the app

### "Notification doesn't arrive"
- **Problem**: Token registered, server responding, but no notification
- **Fix**:
  1. Check APNs server logs for errors
  2. Verify device token format is correct
  3. Ensure iPhone has internet connection

## Files

- **Test Script**: `./test-apns.sh` (executable bash script)
- **App Hook**: `src/hooks/usePushNotifications.js` (handles device token)
- **APNs Backend**: `https://ready-swans-eat.loca.lt` (public URL)

## Next Steps

Once local testing is complete and notifications work:
1. Build for TestFlight via EAS
2. Test with real multiple devices
3. Integrate backend messaging trigger (messages between profiles)

## Environment Variables

The app is already configured with:
```
EXPO_PUBLIC_APNS_SERVICE_URL=https://ready-swans-eat.loca.lt
```

This tells the app where the APNs backend is located.
