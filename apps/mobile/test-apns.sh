#!/bin/bash

# APNs Local Testing Script
# Usage: ./test-apns.sh [device-token]

set -e

APNS_URL="${APNS_URL:-https://ready-swans-eat.loca.lt}"
DEVICE_TOKEN="${1:-}"

echo "🔔 APNs Notification Tester"
echo "================================"
echo "APNs Server: $APNS_URL"
echo ""

# Health check
echo "1️⃣ Checking APNs server health..."
if ! curl -s "$APNS_URL/health" > /dev/null 2>&1; then
    echo "❌ APNs server not responding at $APNS_URL"
    echo "Make sure the server is running: cd /Users/moltbot/.openclaw/workspace/apns-notification-service && npm start"
    exit 1
fi
echo "✅ APNs server is healthy"
echo ""

# Test endpoint (hardcoded device)
echo "2️⃣ Testing notification via hardcoded test endpoint..."
TEST_RESPONSE=$(curl -s -X POST "$APNS_URL/api/notifications/test" \
  -H "Content-Type: application/json" \
  -d '{}')
echo "Response: $TEST_RESPONSE"
echo ""

# If device token provided, register and send
if [ -n "$DEVICE_TOKEN" ]; then
    echo "3️⃣ Registering device token..."
    REGISTER_RESPONSE=$(curl -s -X POST "$APNS_URL/api/devices/register" \
      -H "Content-Type: application/json" \
      -d "{\"deviceToken\": \"$DEVICE_TOKEN\"}")
    echo "Registered: $REGISTER_RESPONSE"
    echo ""
    
    echo "4️⃣ Sending notification to device..."
    SEND_RESPONSE=$(curl -s -X POST "$APNS_URL/api/notifications/send" \
      -H "Content-Type: application/json" \
      -d "{
        \"deviceToken\": \"$DEVICE_TOKEN\",
        \"title\": \"Test Notification\",
        \"body\": \"Hello from APNs!\",
        \"badge\": 1,
        \"sound\": \"default\"
      }")
    echo "Sent: $SEND_RESPONSE"
else
    echo "3️⃣ No device token provided."
    echo "   To test with a real device:"
    echo "   1. Run the app locally: cd apps/mobile && npx expo start --ios"
    echo "   2. Open on iPhone and check console for device token"
    echo "   3. Run: ./test-apns.sh <device-token>"
fi

echo ""
echo "✅ Test complete!"
