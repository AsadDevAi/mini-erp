import { SignUp } from "@clerk/clerk-react";

export default function SignUpPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-950 via-slate-900 to-indigo-950">
      <div className="flex flex-col items-center gap-6">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-white mb-2">EduPlatform</h1>
          <p className="text-slate-400 text-sm">Ro'yxatdan o'tib, o'zingizga mos rolni tanlang</p>
        </div>
        <SignUp
          appearance={{
            elements: {
              rootBox: "w-full",
              card: "shadow-2xl border border-white/10",
            },
          }}
        />
      </div>
    </div>
  );
}
