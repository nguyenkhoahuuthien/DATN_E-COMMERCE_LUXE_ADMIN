"use client";

import { useEffect, useState } from "react";
import { useSelector } from "react-redux";

export default function useAuthGuard() {
  const user = useSelector((state: any) => state.auth.currentUser);
  const [isInitialized, setIsInitialized] = useState(false);
  const [redirectTimer, setRedirectTimer] = useState(null); // State to hold the timer ID

  useEffect(() => {
    if (user !== undefined) {
      setIsInitialized(true);
    }
  }, [user]);

  useEffect(() => {
    if (isInitialized && !user) {
      // Clear any existing timer to avoid multiple redirects
      if (redirectTimer) {
        clearTimeout(redirectTimer);
      }

      // Set a new timeout for redirection (e.g., 500 milliseconds)
      const timerId: any = setTimeout(() => {
        window.location.replace("https://luxe-customer-web-25-local.vercel.app/sign-in");
      }, 1000); // Adjust this value (in milliseconds) as needed

      setRedirectTimer(timerId); // Store the timer ID

      // Cleanup function to clear the timeout if the component unmounts
      return () => {
        if (timerId) {
          clearTimeout(timerId);
        }
      };
    } else if (user && redirectTimer) {
      // If user is found and a timer exists, clear it
      clearTimeout(redirectTimer);
      setRedirectTimer(null);
    }
  }, [isInitialized, user, redirectTimer]); // Add redirectTimer to dependency array

  return null;
}