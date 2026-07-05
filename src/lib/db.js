import { initializeApp } from 'firebase/app';
import { getFirestore, collection, addDoc, getDocs, query, where, orderBy, Timestamp } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID
};

const isFirebaseConfigured = !!firebaseConfig.apiKey;

let db;
if (isFirebaseConfigured) {
  const app = initializeApp(firebaseConfig);
  db = getFirestore(app);
}

// Fallback to localStorage for demo/development if Firebase is not configured
const LOCAL_STORAGE_KEY = 'pslab_weekly_reports_mock';

export const isUsingMockDB = !isFirebaseConfigured;

export const saveReport = async (reportData) => {
  if (isFirebaseConfigured) {
    try {
      const docRef = await addDoc(collection(db, "reports"), {
        ...reportData,
        createdAt: Timestamp.now()
      });
      return docRef.id;
    } catch (e) {
      console.error("Error adding document: ", e);
      throw e;
    }
  } else {
    // Mock implementation
    return new Promise((resolve) => {
      setTimeout(() => {
        const existing = JSON.parse(localStorage.getItem(LOCAL_STORAGE_KEY) || '[]');
        const newReport = {
          ...reportData,
          id: Date.now().toString(),
          createdAt: new Date().toISOString()
        };
        // Remove existing report for same week and user if any
        const filtered = existing.filter(r => !(r.weekId === reportData.weekId && r.author === reportData.author));
        filtered.push(newReport);
        localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(filtered));
        resolve(newReport.id);
      }, 300);
    });
  }
};

export const getReportsByWeek = async (weekId) => {
  if (isFirebaseConfigured) {
    try {
      const q = query(collection(db, "reports"), where("weekId", "==", weekId));
      const querySnapshot = await getDocs(q);
      const reports = [];
      querySnapshot.forEach((doc) => {
        reports.push({ id: doc.id, ...doc.data() });
      });
      return reports;
    } catch (e) {
      console.error("Error getting documents: ", e);
      throw e;
    }
  } else {
    // Mock implementation
    return new Promise((resolve) => {
      setTimeout(() => {
        const existing = JSON.parse(localStorage.getItem(LOCAL_STORAGE_KEY) || '[]');
        resolve(existing.filter(r => r.weekId === weekId));
      }, 300);
    });
  }
};
