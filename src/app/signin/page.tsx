"use client";

import { auth } from "@/lib/firebase";
import { GoogleAuthProvider, signInWithPopup, signOut } from "firebase/auth";
import { useRouter } from "next/navigation";

const ADMIN_EMAIL = process.env.ADMIN_EMAIL;

export default function AdminSignInPage() {
  const router = useRouter();

  const handleSignIn = async () => {
    try {
      const provider = new GoogleAuthProvider();
      const result = await signInWithPopup(auth, provider);

      const user = result.user;

      if (user.email !== ADMIN_EMAIL) {
        await signOut(auth);
        router.replace("/");

        return;
      }

      const token = await user.getIdToken(true);

      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!res.ok) throw new Error("Not authorized");

      router.push("/admin");
    } catch (err) {
      console.log(err);
      router.replace("/");
    }
  };

  return (
    <div className="h-screen w-screen flex items-center justify-center">
      <div onClick={handleSignIn} className="w-[50px] h-[50px]"></div>
    </div>
  );
}
