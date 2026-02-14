import * as Notifications from 'expo-notifications';
import * as Device from 'expo-device';
import Constants from 'expo-constants';

// Configure notification handler
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: true,
  }),
});

export async function registerForPushNotifications() {
  if (!Device.isDevice) {
    console.log('Must use physical device for push notifications');
    return null;
  }

  try {
    // Request permissions
    const { status: existingStatus } = await Notifications.getPermissionsAsync();
    let finalStatus = existingStatus;

    if (existingStatus !== 'granted') {
      const { status } = await Notifications.requestPermissionsAsync();
      finalStatus = status;
    }

    if (finalStatus !== 'granted') {
      console.log('Failed to get push token for push notification!');
      return null;
    }

    // Get device token
    const projectId = Constants.expoConfig?.extra?.eas?.projectId;
    if (!projectId) {
      throw new Error('Project ID not found in app config');
    }

    const token = (await Notifications.getExpoPushTokenAsync({ projectId })).data;
    console.log('🔑 Expo Push Token:', token);

    // Send token to APNs backend
    const backendUrl = Constants.expoConfig?.extra?.apnsBackendUrl;
    if (backendUrl) {
      try {
        const response = await fetch(`${backendUrl}/api/notifications/register`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ deviceToken: token }),
        });

        if (response.ok) {
          console.log('✅ Token registered with APNs backend');
        } else {
          console.warn('Failed to register token with backend:', response.status);
        }
      } catch (error) {
        console.warn('Error registering token with backend:', error);
      }
    }

    return token;
  } catch (error) {
    console.error('Error registering for push notifications:', error);
    return null;
  }
}

export function setupNotificationListeners() {
  // Listen for notifications when app is in foreground
  const foregroundSubscription = Notifications.addNotificationReceivedListener(
    (notification) => {
      console.log('📬 Notification received:', notification);
    }
  );

  // Listen for notification taps
  const responseSubscription = Notifications.addNotificationResponseReceivedListener(
    (response) => {
      console.log('👆 Notification tapped:', response);
      // Handle notification press here
    }
  );

  return () => {
    foregroundSubscription.remove();
    responseSubscription.remove();
  };
}
