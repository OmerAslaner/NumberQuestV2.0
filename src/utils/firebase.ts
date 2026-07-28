import { initializeApp, getApps, getApp } from 'firebase/app';
import { 
  getAuth,
  signInWithPopup, 
  signInWithRedirect,
  getRedirectResult,
  GoogleAuthProvider, 
  signInAnonymously, 
  signOut, 
  User,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  EmailAuthProvider,
  linkWithCredential,
  initializeAuth,
  browserLocalPersistence,
  signInWithCredential
} from 'firebase/auth';
import { 
  getFirestore, 
  doc, 
  setDoc, 
  getDoc,
  updateDoc,
  serverTimestamp
} from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyCTzf0kes55xJ6PZYKu0XMo9wt-MZp1Ae8",
  authDomain: "number-quest-4ada7.firebaseapp.com",
  projectId: "number-quest-4ada7",
  storageBucket: "number-quest-4ada7.firebasestorage.app",
  messagingSenderId: "14312300111",
  appId: "1:14312300111:web:3e72fa90997181a2b2d43a",
  measurementId: "G-PMJH1SWJKX"
};

// Initialize Firebase (safeguard for server-side Next.js hot-reloads)
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();
// Safe conditional Auth initialization to avoid Next.js HMR/SSR duplicate initialization errors
let auth: any;
try {
  auth = getAuth(app);
} catch (e) {
  auth = initializeAuth(app, {
    persistence: browserLocalPersistence
  });
}

// Initialize Firestore
const db = getFirestore(app);

// Authentication Functions
export const loginWithGoogle = async () => {
  const provider = new GoogleAuthProvider();
  provider.addScope('profile');
  provider.addScope('email');

  const isWebView = typeof window !== 'undefined' && 
    (window.location.search.includes('platform=mobileapp') || 
     (typeof navigator !== 'undefined' && (/wv|WebView|Android.*Version\/|iPhone.*like Mac OS X.*Safari\/[0-9.]+\s+Mobile\/|Expo/i).test(navigator.userAgent)));

  if (isWebView) {
    console.log("WebView detected. Sending GOOGLE_SIGN_IN postMessage to Native App...");
    if (typeof window !== 'undefined' && (window as any).ReactNativeWebView) {
      (window as any).ReactNativeWebView.postMessage(JSON.stringify({ type: 'GOOGLE_SIGN_IN' }));
    } else {
      try {
        await signInWithRedirect(auth, provider);
      } catch (error) {
        console.error("signInWithRedirect failed: ", error);
        throw error;
      }
    }
    return null;
  } else {
    console.log("Standard browser / System Chrome. Using signInWithPopup...");
    try {
      const result = await signInWithPopup(auth, provider);
      return result.user;
    } catch (error) {
      console.error("signInWithPopup failed, fallback to redirect: ", error);
      await signInWithRedirect(auth, provider);
      return null;
    }
  }
};

export const loginWithGoogleCredential = async (idToken: string) => {
  try {
    const credential = GoogleAuthProvider.credential(idToken);
    const result = await signInWithCredential(auth, credential);
    return result.user;
  } catch (error) {
    console.error("loginWithGoogleCredential failed: ", error);
    throw error;
  }
};

export const getGoogleRedirectResult = async () => {
  try {
    console.log("Checking Google Sign-In redirect result...");
    const result = await getRedirectResult(auth);
    if (result) {
      console.log("Google redirect sign-in success: ", result.user);
      return result.user;
    }
    console.log("No pending redirect result found.");
    return null;
  } catch (error) {
    console.error("Error retrieving Google redirect result: ", error);
    throw error;
  }
};

export const loginAnonymously = async () => {
  try {
    const result = await signInAnonymously(auth);
    return result.user;
  } catch (error) {
    console.error("Guest login error: ", error);
    throw error;
  }
};

export const logoutUser = async () => {
  try {
    await signOut(auth);
  } catch (error) {
    console.error("Sign out error: ", error);
    throw error;
  }
};

export const registerWithEmail = async (email: string, password: string) => {
  try {
    const result = await createUserWithEmailAndPassword(auth, email, password);
    return result.user;
  } catch (error) {
    console.error("Email signup error: ", error);
    throw error;
  }
};

export const loginWithEmail = async (email: string, password: string) => {
  try {
    const result = await signInWithEmailAndPassword(auth, email, password);
    return result.user;
  } catch (error) {
    console.error("Email login error: ", error);
    throw error;
  }
};

export const linkEmailAccount = async (email: string, password: string) => {
  try {
    const currentUser = auth.currentUser;
    if (!currentUser) throw new Error("No user currently logged in.");
    const credential = EmailAuthProvider.credential(email, password);
    const result = await linkWithCredential(currentUser, credential);
    return result.user;
  } catch (error) {
    console.error("Error linking email account: ", error);
    throw error;
  }
};

// Firestore Database syncing functions
export const saveCloudUserData = async (userId: string, data: any) => {
  try {
    const userDocRef = doc(db, 'users', userId);
    await setDoc(userDocRef, {
      ...data,
      updatedAt: new Date().toISOString()
    }, { merge: true });
  } catch (error) {
    console.error("Error saving user data: ", error);
  }
};

export const getCloudUserData = async (userId: string) => {
  try {
    const userDocRef = doc(db, 'users', userId);
    const userDoc = await getDoc(userDocRef);
    if (userDoc.exists()) {
      return userDoc.data();
    }
    return null;
  } catch (error) {
    console.error("Error getting user data: ", error);
    return null;
  }
};

export const syncPlayerScoreboard = async (userId: string, level: number, displayName?: string | null) => {
  try {
    const playerDocRef = doc(db, 'leaderboard', userId);
    const playerDoc = await getDoc(playerDocRef);
    
    if (!playerDoc.exists()) {
      const randomId = Math.floor(1000 + Math.random() * 9000);
      let defaultUsername = displayName ? displayName.replace(/\s+/g, '_') : `Oyuncu_${randomId}`;
      if (defaultUsername.length > 15) {
        defaultUsername = defaultUsername.substring(0, 15);
      }
      
      await setDoc(playerDocRef, {
        uid: userId,
        username: defaultUsername,
        level: level,
        updatedAt: serverTimestamp()
      });
      return defaultUsername;
    } else {
      const existingData = playerDoc.data();
      const updateFields: any = {
        updatedAt: serverTimestamp()
      };
      
      if (level > (existingData.level || 0)) {
        updateFields.level = level;
      }
      
      await updateDoc(playerDocRef, updateFields);
      return existingData.username || '';
    }
  } catch (error) {
    console.error("Error syncing player scoreboard: ", error);
    return '';
  }
};

export const updateUsername = async (userId: string, newUsername: string) => {
  try {
    const playerDocRef = doc(db, 'leaderboard', userId);
    await updateDoc(playerDocRef, {
      username: newUsername,
      updatedAt: serverTimestamp()
    });
    return true;
  } catch (error) {
    console.error("Error updating username: ", error);
    return false;
  }
};

export { app, auth, db };
