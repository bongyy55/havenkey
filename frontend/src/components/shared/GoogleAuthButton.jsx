"use client";

import { GoogleOAuthProvider, GoogleLogin } from "@react-oauth/google";
import { useRouter } from "next/navigation";
import { API_URL } from "@/lib/api";
import { useToast } from "@/components/shared/Toast/ToastProvider";

export default function GoogleAuthButton({ role }) {
  const router = useRouter();
  const { showToast } = useToast();

  const handleSuccess = async (response) => {
    try {
      const res = await fetch(`${API_URL}/google`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ credential: response.credential, role }),
      });
      const data = await res.json();

      if (!res.ok) {
        showToast(data.detail || "Google sign-in failed.", "error");
        return;
      }

      // TODO: match whatever your login page does with the token
      localStorage.setItem("access_token", data.access_token);
      localStorage.setItem("user", JSON.stringify(data.user));

      showToast("Signed in with Google.", "success");
      router.push("/");
    } catch {
      showToast("Could not connect to the server. Please try again.", "error");
    }
  };

  return (
    <GoogleOAuthProvider clientId={process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID}>
      <div className="flex justify-center">
        <GoogleLogin
          onSuccess={handleSuccess}
          onError={() => showToast("Google sign-in failed.", "error")}
          text="continue_with"
          theme="outline"
          shape="rectangular"
          width="360"
        />
      </div>
    </GoogleOAuthProvider>
  );
}