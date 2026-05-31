import { initializeApp, getApps, getApp } from "firebase/app";
import { getFirestore, doc, setDoc, getDoc, collection, getDocs, query, where } from "firebase/firestore";

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
  measurementId: process.env.NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID
};

// Initialize Firebase only if config is provided
const isConfigured = !!firebaseConfig.projectId;
const app = isConfigured 
  ? (!getApps().length ? initializeApp(firebaseConfig) : getApp())
  : null;
const db = isConfigured ? getFirestore(app) : null;

// Helper to save a score
export const saveScore = async (sessionId, tripletId, rating) => {
  if (!db) {
    console.warn("Firebase is not configured. Mocking saveScore.");
    // Mock save to localStorage for fallback testing
    const mockScores = JSON.parse(localStorage.getItem(`mock_scores_${sessionId}`) || "{}");
    mockScores[tripletId] = rating;
    localStorage.setItem(`mock_scores_${sessionId}`, JSON.stringify(mockScores));
    return;
  }

  try {
    const scoreRef = doc(db, "evaluations", `${sessionId}_${tripletId}`);
    await setDoc(scoreRef, {
      sessionId,
      tripletId,
      rating,
      timestamp: new Date()
    }, { merge: true });
  } catch (error) {
    console.error("Error saving score to Firebase:", error);
  }
};

// Helper to get a score
export const getScore = async (sessionId, tripletId) => {
  if (!db) {
    console.warn("Firebase is not configured. Mocking getScore.");
    const mockScores = JSON.parse(localStorage.getItem(`mock_scores_${sessionId}`) || "{}");
    return mockScores[tripletId] || null;
  }

  try {
    const scoreRef = doc(db, "evaluations", `${sessionId}_${tripletId}`);
    const scoreSnap = await getDoc(scoreRef);
    if (scoreSnap.exists()) {
      return scoreSnap.data().rating;
    }
  } catch (error) {
    console.error("Error getting score from Firebase:", error);
  }
  return null;
};

// Helper to save user info
export const saveUserInfo = async (sessionId, expertiseLevel, learningMethod) => {
  if (!db) {
    console.warn("Firebase is not configured. Mocking saveUserInfo.");
    return;
  }

  try {
    const userRef = doc(db, "users", sessionId);
    await setDoc(userRef, {
      sessionId,
      expertiseLevel,
      learningMethod,
      timestamp: new Date()
    }, { merge: true });
  } catch (error) {
    console.error("Error saving user info to Firebase:", error);
  }
};
