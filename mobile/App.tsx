import React, { useState, useRef, useEffect } from 'react';
import { 
  StyleSheet, SafeAreaView, StatusBar, View, Text, TouchableOpacity, ActivityIndicator, Platform, Image, Animated, AppState, AppStateStatus
} from 'react-native';
import { WebView } from 'react-native-webview';
import * as Notifications from 'expo-notifications';
import * as Device from 'expo-device';
import * as WebBrowser from 'expo-web-browser';

let GoogleSignin: any = null;
try {
  GoogleSignin = require('@react-native-google-signin/google-signin').GoogleSignin;
  GoogleSignin.configure({
    webClientId: '14312300111-3e72fa90997181a2b2d43a.apps.googleusercontent.com',
  });
} catch (e) {}

// Optional import wrapper for Crashlytics to keep Expo Go compatibility
let crashlytics: any = null;
try {
  crashlytics = require('@react-native-firebase/crashlytics').default;
} catch (e) {
  // Silent fallback when running on Expo Go without native Firebase packages linked
}

const DEFAULT_GAME_URL = 'https://numberquest-five.vercel.app';

// Setup default notification handler behavior
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

// Custom Loading Screen Component with Custom App Logo and Bottom Progress Bar
function CustomLoadingScreen({ subtitle }: { subtitle: string }) {
  const progressAnim = useRef(new Animated.Value(0.1)).current;

  useEffect(() => {
    const animation = Animated.loop(
      Animated.sequence([
        Animated.timing(progressAnim, {
          toValue: 0.9,
          duration: 1200,
          useNativeDriver: false,
        }),
        Animated.timing(progressAnim, {
          toValue: 0.1,
          duration: 300,
          useNativeDriver: false,
        }),
      ])
    );
    animation.start();
    return () => animation.stop();
  }, [progressAnim]);

  const barWidth = progressAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0%', '100%'],
  });

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#070913" />
      <View style={styles.customLoadingWrapper}>
        {/* Center Logo & Game Title */}
        <View style={styles.logoCenterContainer}>
          <View style={styles.logoGlowBox}>
            <Image 
              source={require('./assets/icon.png')} 
              style={styles.customAppLogo} 
              resizeMode="contain" 
            />
          </View>
          <Text style={styles.gameTitleText}>NUMBER QUEST</Text>
        </View>

        {/* Bottom Loading Progress Bar */}
        <View style={styles.bottomLoadingContainer}>
          <Text style={styles.bottomLoadingSubText}>{subtitle}</Text>
          <View style={styles.progressBarTrack}>
            <Animated.View style={[styles.progressBarFill, { width: barWidth }]} />
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
}

export default function App() {
  const [resolvedGameUrl, setResolvedGameUrl] = useState<string | null>(null);
  const [resolvingUrl, setResolvingUrl] = useState(true);
  const [resolvingError, setResolvingError] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [expoPushToken, setExpoPushToken] = useState('');
  const webViewRef = useRef<WebView>(null);

  const fetchGameUrl = async () => {
    setResolvingUrl(true);
    setResolvingError(false);

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 2000);

    try {
      const response = await fetch('https://api.echovalue.dev/kv/default/gameurl', {
        headers: { 'x-token': 'EwUEYuOwgxiNjJpqUPXq' },
        signal: controller.signal
      });
      clearTimeout(timeoutId);

      if (response.ok) {
        const url = await response.text();
        if (url && url.trim().startsWith('http')) {
          setResolvedGameUrl(url.trim());
          setResolvingUrl(false);
          return;
        }
      }
      throw new Error('KV response not ok or empty');
    } catch (e) {
      clearTimeout(timeoutId);
      console.warn('Falling back to default game URL: ', DEFAULT_GAME_URL);
      setResolvedGameUrl(DEFAULT_GAME_URL);
      setResolvingUrl(false);
    }
  };

  // 1. Setup Push Notifications & Log Native Exceptions
  useEffect(() => {
    fetchGameUrl();

    // Log app start to Crashlytics if available
    try {
      if (crashlytics) {
        crashlytics().log('App started.');
      }
    } catch (e) {
      console.warn("Crashlytics failed to initialize: ", e);
    }

    // Register push notification permissions and fetch token
    registerForPushNotificationsAsync().then(token => {
      if (token) {
        setExpoPushToken(token);
        console.log("Registered Push Token: ", token);
      }
    });

    // Handle received notification while app is running
    const notificationListener = Notifications.addNotificationReceivedListener(notification => {
      console.log('Received notification: ', notification);
    });

    // Handle user interaction with notification (e.g. tapping it)
    const responseListener = Notifications.addNotificationResponseReceivedListener(response => {
      console.log('Notification tapped: ', response);
    });

    // Handle app background/foreground lifecycle to mute/resume audio
    const appStateSubscription = AppState.addEventListener('change', (nextAppState: AppStateStatus) => {
      if (nextAppState === 'background' || nextAppState === 'inactive') {
        webViewRef.current?.injectJavaScript(`
          if (window.__pauseAudio) { window.__pauseAudio(); }
          true;
        `);
      } else if (nextAppState === 'active') {
        webViewRef.current?.injectJavaScript(`
          if (window.__resumeAudio) { window.__resumeAudio(); }
          true;
        `);
      }
    });

    return () => {
      appStateSubscription.remove();
      Notifications.removeNotificationSubscription(notificationListener);
      Notifications.removeNotificationSubscription(responseListener);
    };
  }, []);

  const handleReload = () => {
    setError(false);
    fetchGameUrl();
  };

  if (resolvingUrl) {
    return <CustomLoadingScreen subtitle="SUNUCUYA BAĞLANILIYOR..." />;
  }

  if (resolvingError || !resolvedGameUrl) {
    return (
      <SafeAreaView style={styles.container}>
        <StatusBar barStyle="light-content" backgroundColor="#070913" />
        <View style={styles.errorContainer}>
          <Text style={styles.errorTitle}>Bağlantı Hatası</Text>
          <Text style={styles.errorText}>
            Oyun sunucusuna bağlanılamadı. Lütfen internet bağlantınızı kontrol edip tekrar deneyin.
          </Text>
          <TouchableOpacity style={styles.button} onPress={fetchGameUrl}>
            <Text style={styles.buttonText}>Tekrar Dene</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#070913" />
      
      <WebView
        ref={webViewRef}
        source={{ uri: `${resolvedGameUrl}?platform=mobileapp` }}
        userAgent="Mozilla/5.0 (Linux; Android 13; K) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.6261.119 Mobile Safari/537.36"
        style={styles.webview}
        javaScriptEnabled={true}
        domStorageEnabled={true}
        thirdPartyCookiesEnabled={true}
        sharedCookiesEnabled={true}
        supportMultipleWindows={false}
        allowsBackForwardNavigationGestures={false}
        bounces={false}
        overScrollMode="never"
        showsHorizontalScrollIndicator={false}
        showsVerticalScrollIndicator={false}
        onLoadEnd={() => setLoading(false)}
        onMessage={async (event) => {
          try {
            const data = JSON.parse(event.nativeEvent.data);
            if (data && data.type === 'GOOGLE_SIGN_IN') {
              try {
                if (GoogleSignin) {
                  await GoogleSignin.hasPlayServices();
                  const userInfo = await GoogleSignin.signIn();
                  const idToken = userInfo.data?.idToken || userInfo.idToken;
                  if (idToken) {
                    webViewRef.current?.injectJavaScript(`
                      window.postMessage(JSON.stringify({ type: 'GOOGLE_SIGN_IN_SUCCESS', idToken: '${idToken}' }));
                      true;
                    `);
                    return;
                  }
                }
              } catch (e) {
                console.warn("Native GoogleSignin failed/cancelled, trying WebBrowser fallback...", e);
              }

              // Fallback: System Browser overlay to Google OAuth handler
              try {
                const targetAuthUrl = 'https://number-quest-4ada7.firebaseapp.com/__/auth/handler?apiKey=AIzaSyCTzf0kes55xJ6PZYKu0XMo9wt-MZp1Ae8&appName=%5BDEFAULT%5D&authType=signInViaRedirect&providerId=google.com&scopes=profile%2Cemail';
                await WebBrowser.openBrowserAsync(targetAuthUrl);
              } catch (err) {
                console.error("WebBrowser fallback error:", err);
              }
            }
          } catch (err) {
            console.warn("onMessage parse error:", err);
          }
        }}
        onError={(syntheticEvent) => {
          const { nativeEvent } = syntheticEvent;
          console.warn('WebView error: ', nativeEvent);
          
          try {
            if (crashlytics) {
              crashlytics().recordError(new Error(`WebView Connection Error: ${nativeEvent.description}`));
            }
          } catch (e) {}

          setLoading(false);
          setError(true);
        }}
        onHttpError={(syntheticEvent) => {
          const { nativeEvent } = syntheticEvent;
          console.warn('WebView HTTP error: ', nativeEvent);

          try {
            if (crashlytics) {
              crashlytics().recordError(new Error(`WebView HTTP Error: Code ${nativeEvent.statusCode} on ${nativeEvent.url}`));
            }
          } catch (e) {}

          setLoading(false);
          setError(true);
        }}
      />

      {loading && <CustomLoadingScreen subtitle="YÜKLENİYOR..." />}

      {error && (
        <View style={styles.errorContainer}>
          <Text style={styles.errorTitle}>Bağlantı Hatası</Text>
          <Text style={styles.errorText}>
            Sunucuya erişilemiyor. Lütfen tekrar deneyiniz.
          </Text>
          <TouchableOpacity style={styles.button} onPress={handleReload}>
            <Text style={styles.buttonText}>Tekrar Yenile</Text>
          </TouchableOpacity>
        </View>
      )}
    </SafeAreaView>
  );
}

// Push notification token request logic
async function registerForPushNotificationsAsync() {
  let token;
  
  if (Platform.OS === 'android') {
    await Notifications.setNotificationChannelAsync('default', {
      name: 'default',
      importance: Notifications.AndroidImportance.MAX,
      vibrationPattern: [0, 250, 250, 250],
      lightColor: '#FF231F7C',
    });
  }

  if (Device.isDevice) {
    const { status: existingStatus } = await Notifications.getPermissionsAsync();
    let finalStatus = existingStatus;
    if (existingStatus !== 'granted') {
      const { status } = await Notifications.requestPermissionsAsync();
      finalStatus = status;
    }
    if (finalStatus !== 'granted') {
      console.warn('Failed to get push token for push notifications!');
      return;
    }
    try {
      const projectId = Constants?.expoConfig?.extra?.eas?.projectId ?? 'default';
      token = (await Notifications.getExpoPushTokenAsync({ projectId })).data;
    } catch (error) {
      try {
        token = (await Notifications.getExpoPushTokenAsync()).data;
      } catch (err) {
        console.warn('Error fetching expo push token: ', err);
      }
    }
  } else {
    console.log('Must use physical device for Push Notifications');
  }

  return token;
}

let Constants: any = null;
try {
  Constants = require('expo-constants').default;
} catch (e) {}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#070913',
  },
  webview: {
    flex: 1,
    backgroundColor: '#070913',
  },
  customLoadingWrapper: {
    flex: 1,
    backgroundColor: '#070913',
    justifyContent: 'center',
    alignItems: 'center',
  },
  logoCenterContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 50,
  },
  logoGlowBox: {
    width: 120,
    height: 120,
    borderRadius: 28,
    backgroundColor: 'rgba(0, 242, 254, 0.08)',
    borderWidth: 2,
    borderColor: '#00f2fe',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#00f2fe',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 20,
    elevation: 12,
    marginBottom: 18,
  },
  customAppLogo: {
    width: 100,
    height: 100,
    borderRadius: 22,
  },
  gameTitleText: {
    color: '#ffffff',
    fontSize: 26,
    fontWeight: '900',
    letterSpacing: 4,
    textShadowColor: 'rgba(0, 242, 254, 0.6)',
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 12,
  },
  bottomLoadingContainer: {
    position: 'absolute',
    bottom: 50,
    left: 40,
    right: 40,
    alignItems: 'center',
  },
  bottomLoadingSubText: {
    color: 'rgba(255, 255, 255, 0.75)',
    fontSize: 13,
    fontWeight: '600',
    marginBottom: 12,
    letterSpacing: 1.5,
  },
  progressBarTrack: {
    width: '100%',
    height: 6,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 3,
    overflow: 'hidden',
  },
  progressBarFill: {
    height: '100%',
    backgroundColor: '#00f2fe',
    borderRadius: 3,
  },
  errorContainer: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: '#070913',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 30,
  },
  errorTitle: {
    color: '#ff007f',
    fontSize: 22,
    fontWeight: '800',
    marginBottom: 10,
  },
  errorText: {
    color: '#94a3b8',
    fontSize: 14,
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: 24,
  },
  button: {
    backgroundColor: '#00f2fe',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 12,
    elevation: 3,
    shadowColor: '#00f2fe',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
  },
  buttonText: {
    color: '#070913',
    fontSize: 14,
    fontWeight: '800',
  },
});
