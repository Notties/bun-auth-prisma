import { signIn } from "@/lib/auth-client";

export default function ButtonGoogleLogin() {
  return (
    <button
      type="button"
      className="w-full bg-white text-black font-medium rounded-md px-4 py-2 hover:bg-gray-200"
      onClick={() =>
        signIn.social({
          provider: "google",
          callbackURL: "http://localhost:3000/dashboard",
        })
      }
    >
      Google
    </button>
  );
}
