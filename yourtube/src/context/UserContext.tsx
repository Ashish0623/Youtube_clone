"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

import {
  onAuthStateChanged,
  signInWithPopup,
  GoogleAuthProvider,
  signOut,
  User as FirebaseUser,
} from "firebase/auth";

import { auth } from "@/lib/firebase";

interface User {
  id: string;
  uid?: string;
  _id?: string;
  name: string;
  displayName?: string;
  email: string;
  image: string;
  photoURL?: string;

  channelname?: string;
  handle?: string;
  description?: string;
  channelimage?: string;
}
interface UserContextType {
  user: User | null;
  setUser: React.Dispatch<React.SetStateAction<User | null>>;
  logout: () => Promise<void>;
  handlegooglesignin: () => Promise<void>;
}

const UserContext = createContext<UserContextType | null>(null);

// Backend URL from frontend .env
const BACKEND_URL = process.env.NEXT_PUBLIC_BACKEND_URL;

export function UserProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  // Google Sign In
  const handlegooglesignin = async () => {
    try {
      const provider = new GoogleAuthProvider();
      await signInWithPopup(auth, provider);
    } catch (error) {
      console.error("Google Sign In Error:", error);
    }
  };

  // Logout
  const logout = async () => {
    try {
      await signOut(auth);
      setUser(null);
    } catch (error) {
      console.error("Logout Error:", error);
      throw error;
    }
  };

  // Firebase Auth + MongoDB Sync
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (!firebaseUser) {
        setUser(null);
        return;
      }

      // Firebase user info immediately set
      setUser({
        id: firebaseUser.uid,
        uid: firebaseUser.uid,
        name: firebaseUser.displayName || "User",
        email: firebaseUser.email || "",
        image: firebaseUser.photoURL || "",
        photoURL: firebaseUser.photoURL || "",
      });

      try {
        if (!BACKEND_URL) {
          console.error("NEXT_PUBLIC_BACKEND_URL missing in frontend .env");
          return;
        }

        const token = await firebaseUser.getIdToken();

        const response = await fetch(
          `${BACKEND_URL.replace(/\/$/, "")}/api/users/sync`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify({
              uid: firebaseUser.uid,
              name: firebaseUser.displayName,
              email: firebaseUser.email,
              image: firebaseUser.photoURL,
            }),
          },
        );

        if (!response.ok) {
          const errorText = await response.text();

          throw new Error(
            `Backend Sync Failed: ${response.status} ${errorText}`,
          );
        }

        const mongoUser = await response.json();

        setUser({
          id: firebaseUser.uid,
          uid: firebaseUser.uid,
          _id: mongoUser._id,
          name: mongoUser.name || firebaseUser.displayName || "User",
          email: firebaseUser.email || "",
          image: mongoUser.image || firebaseUser.photoURL || "",
          photoURL: firebaseUser.photoURL || "",
          channelname: mongoUser.channelname,
          handle: mongoUser.handle,
          description: mongoUser.description,
          channelimage: mongoUser.channelimage,
        });

        console.log("User synced with MongoDB successfully!");
      } catch (error) {
        console.error("MongoDB User Sync Error:", error);
      }
    });

    return () => unsubscribe();
  }, []);

  return (
    <UserContext.Provider
      value={{
        user,
        setUser,
        logout,
        handlegooglesignin,
      }}
    >
      {children}
    </UserContext.Provider>
  );
}

export function useUser() {
  const context = useContext(UserContext);

  if (context === null) {
    throw new Error("useUser must be used inside UserProvider");
  }

  return context;
}
