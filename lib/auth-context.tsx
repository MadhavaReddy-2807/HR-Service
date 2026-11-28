"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import {
  User,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  signInWithPopup,
  sendPasswordResetEmail,
} from "firebase/auth";
import { doc, getDoc, setDoc } from "firebase/firestore";
import { auth, db, googleProvider, isFirebaseConfigured } from "./firebase";
import { UserProfile, mockCompanyProfile, mockJobSeekerProfile } from "./mock-data";

interface AuthContextType {
  user: User | null;
  userProfile: UserProfile | null;
  loading: boolean;
  isDemoMode: boolean;
  error: string | null;
  setError: (err: string | null) => void;
  loginWithEmail: (email: string, pass: string) => Promise<UserProfile | null>;
  registerWithEmail: (
    role: "company" | "jobseeker",
    email: string,
    pass: string,
    fullName: string,
    extra: {
      phone?: string;
      companyName?: string;
      qualification?: string;
      location?: string;
    }
  ) => Promise<UserProfile | null>;
  loginWithGoogle: (rolePreference?: "company" | "jobseeker") => Promise<UserProfile | null>;
  resetPassword: (email: string) => Promise<void>;
  logout: () => Promise<void>;
  demoLoginAs: (role: "company" | "jobseeker") => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [isDemoMode, setIsDemoMode] = useState(!isFirebaseConfigured);
  const [error, setError] = useState<string | null>(null);

  // Check stored mock session on client side
  useEffect(() => {
    if (typeof window !== "undefined") {
      const storedDemo = localStorage.getItem("talentbridge_demo_user");
      if (storedDemo) {
        try {
          const parsed = JSON.parse(storedDemo) as UserProfile;
          setUserProfile(parsed);
          setUser({
            uid: parsed.uid,
            email: parsed.email,
            displayName: parsed.fullName,
          } as User);
        } catch {
          // ignore corrupted local storage
        }
      }
    }
  }, []);

  // Listen for real Firebase auth if configured
  useEffect(() => {
    if (!auth) {
      setLoading(false);
      return;
    }

    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      setUser(currentUser);
      if (currentUser) {
        try {
          // Fetch user profile from Firestore
          const userDocRef = doc(db, "users", currentUser.uid);
          const docSnap = await getDoc(userDocRef);

          if (docSnap.exists()) {
            setUserProfile(docSnap.data() as UserProfile);
          } else {
            // Document might not exist yet if created via Google
            const fallbackProfile: UserProfile = {
              uid: currentUser.uid,
              fullName: currentUser.displayName || "Member",
              email: currentUser.email || "",
              role: "jobseeker", // default if unset
              createdAt: new Date().toISOString(),
              profileCompleted: false,
            };
            setUserProfile(fallbackProfile);
          }
        } catch (err: any) {
          console.warn("Firestore profile fetch error:", err.message);
        }
      } else {
        // If not logged in to Firebase and not using demo account
        const storedDemo = typeof window !== "undefined" ? localStorage.getItem("talentbridge_demo_user") : null;
        if (!storedDemo) {
          setUserProfile(null);
        }
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const loginWithEmail = async (email: string, pass: string): Promise<UserProfile | null> => {
    setError(null);
    try {
      const cred = await signInWithEmailAndPassword(auth, email, pass);
      const userDocRef = doc(db, "users", cred.user.uid);
      const docSnap = await getDoc(userDocRef);

      if (docSnap.exists()) {
        const profile = docSnap.data() as UserProfile;
        setUserProfile(profile);
        return profile;
      } else {
        const fallback: UserProfile = {
          uid: cred.user.uid,
          fullName: cred.user.displayName || "TalentBridge User",
          email: cred.user.email || email,
          role: "jobseeker",
          profileCompleted: false,
        };
        setUserProfile(fallback);
        return fallback;
      }
    } catch (err: any) {
      // If Firebase credentials are not valid in test environment, offer clean explanation
      const msg = err.code ? formatAuthError(err.code) : err.message;
      setError(msg);
      throw new Error(msg);
    }
  };

  const registerWithEmail = async (
    role: "company" | "jobseeker",
    email: string,
    pass: string,
    fullName: string,
    extra: {
      phone?: string;
      companyName?: string;
      qualification?: string;
      location?: string;
    }
  ): Promise<UserProfile | null> => {
    setError(null);
    try {
      const cred = await createUserWithEmailAndPassword(auth, email, pass);
      const newProfile: UserProfile = {
        uid: cred.user.uid,
        fullName,
        email,
        role,
        phone: extra.phone || "",
        createdAt: new Date().toISOString(),
        profileCompleted: true,
        ...(role === "company" && { companyName: extra.companyName || "My Company" }),
        ...(role === "jobseeker" && {
          qualification: extra.qualification || "",
          location: extra.location || "",
        }),
      };

      // Write to Firestore users collection
      await setDoc(doc(db, "users", cred.user.uid), newProfile);
      setUserProfile(newProfile);
      return newProfile;
    } catch (err: any) {
      const msg = err.code ? formatAuthError(err.code) : err.message;
      setError(msg);
      throw new Error(msg);
    }
  };

  const loginWithGoogle = async (rolePreference: "company" | "jobseeker" = "jobseeker"): Promise<UserProfile | null> => {
    setError(null);
    try {
      const cred = await signInWithPopup(auth, googleProvider);
      const userDocRef = doc(db, "users", cred.user.uid);
      const docSnap = await getDoc(userDocRef);

      if (docSnap.exists()) {
        const profile = docSnap.data() as UserProfile;
        setUserProfile(profile);
        return profile;
      } else {
        const newProfile: UserProfile = {
          uid: cred.user.uid,
          fullName: cred.user.displayName || "Google User",
          email: cred.user.email || "",
          role: rolePreference,
          phone: "",
          createdAt: new Date().toISOString(),
          profileCompleted: true,
          ...(rolePreference === "company" ? { companyName: "New Enterprise" } : {}),
        };
        await setDoc(userDocRef, newProfile);
        setUserProfile(newProfile);
        return newProfile;
      }
    } catch (err: any) {
      const msg = err.code ? formatAuthError(err.code) : err.message;
      setError(msg);
      throw new Error(msg);
    }
  };

  const resetPassword = async (email: string): Promise<void> => {
    setError(null);
    try {
      await sendPasswordResetEmail(auth, email);
    } catch (err: any) {
      const msg = err.code ? formatAuthError(err.code) : err.message;
      setError(msg);
      throw new Error(msg);
    }
  };

  const logout = async () => {
    if (typeof window !== "undefined") {
      localStorage.removeItem("talentbridge_demo_user");
    }
    setUserProfile(null);
    setUser(null);
    try {
      if (auth) {
        await signOut(auth);
      }
    } catch {
      // signOut cleanup
    }
  };

  const demoLoginAs = (role: "company" | "jobseeker") => {
    const profile = role === "company" ? mockCompanyProfile : mockJobSeekerProfile;
    setUserProfile(profile);
    setUser({
      uid: profile.uid,
      email: profile.email,
      displayName: profile.fullName,
    } as User);
    if (typeof window !== "undefined") {
      localStorage.setItem("talentbridge_demo_user", JSON.stringify(profile));
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        userProfile,
        loading,
        isDemoMode,
        error,
        setError,
        loginWithEmail,
        registerWithEmail,
        loginWithGoogle,
        resetPassword,
        logout,
        demoLoginAs,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}

function formatAuthError(code: string): string {
  switch (code) {
    case "auth/user-not-found":
    case "auth/wrong-password":
    case "auth/invalid-credential":
      return "Invalid email or password. Please verify your credentials.";
    case "auth/email-already-in-use":
      return "An account with this email address already exists. Please log in.";
    case "auth/weak-password":
      return "Password is too weak. Please use at least 6 characters.";
    case "auth/invalid-email":
      return "Please enter a valid email address.";
    case "auth/network-request-failed":
      return "Network connection issue. Please check your internet connection.";
    case "auth/popup-closed-by-user":
      return "Google sign-in popup was closed before completing.";
    default:
      return "Authentication error. If Firebase keys are unconfigured, please use Instant Demo Login.";
  }
}
