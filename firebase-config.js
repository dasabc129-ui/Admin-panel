// firebase-config.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-analytics.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyCB4D4bIk5RvRDjbO07921oGaDFV-E9d5c",
  authDomain: "app-store-1eb4b.firebaseapp.com",
  databaseURL: "https://app-store-1eb4b-default-rtdb.firebaseio.com",
  projectId: "app-store-1eb4b",
  storageBucket: "app-store-1eb4b.firebasestorage.app",
  messagingSenderId: "577011629435",
  appId: "1:577011629435:web:e527f76fe598d8e16c91de",
  measurementId: "G-CRM5PR55QB"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getDatabase(app);

// Export the initialized services
export { app, analytics, db };