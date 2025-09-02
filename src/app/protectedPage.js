"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { jwtDecode } from "jwt-decode";

const ProtectedPage = ({ children }) => {
  const router = useRouter();
  const [isChecking, setIsChecking] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      router.replace("/register");
      return;
    }

    try {
      const decoded = jwtDecode(token);
      const currentTime = Date.now() / 1000;

      if (decoded.exp < currentTime) {
        // ❌ Expired token → remove + redirect
        localStorage.removeItem("token");
        router.replace("/register");
      } else {
        // ✅ Token valid → stop checking
        setIsChecking(false);
      }
    } catch (error) {
      // ❌ Invalid token → remove + redirect
      localStorage.removeItem("token");
      router.replace("/register");
    }
  }, [router]);

  if (isChecking) {
    // 🔄 Show nothing while checking (no flicker)
    return null;
  }

  return <>{children}</>;
};

export default ProtectedPage;
