import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { authOptions } from "@/lib/auth";
import { LoginButton } from "@/components/login-button";

export default async function Home() {
  const session = await getServerSession(authOptions);

  if (session) {
    redirect("/dashboard");
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-b from-background to-muted">
      <div className="text-center space-y-6 p-8">
        <div className="space-y-2">
          <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">
            Story Mode
          </h1>
          <p className="text-xl text-muted-foreground max-w-md mx-auto">
            Record your stories, share them with a QR code. Perfect for students to create and share audio stories.
          </p>
        </div>

        <div className="flex flex-col items-center gap-4">
          <LoginButton />
          <p className="text-sm text-muted-foreground">
            Sign in with your Google account to get started
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12 max-w-4xl">
          <div className="p-6 rounded-lg border bg-card">
            <div className="text-3xl mb-2">🎙️</div>
            <h3 className="font-semibold mb-2">Record Stories</h3>
            <p className="text-sm text-muted-foreground">
              Record voice messages directly in your browser
            </p>
          </div>
          <div className="p-6 rounded-lg border bg-card">
            <div className="text-3xl mb-2">📱</div>
            <h3 className="font-semibold mb-2">Generate QR Codes</h3>
            <p className="text-sm text-muted-foreground">
              Get a unique QR code for each recording
            </p>
          </div>
          <div className="p-6 rounded-lg border bg-card">
            <div className="text-3xl mb-2">🖨️</div>
            <h3 className="font-semibold mb-2">Print & Share</h3>
            <p className="text-sm text-muted-foreground">
              Print QR codes to share your stories anywhere
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
