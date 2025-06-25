import { SignedIn, SignedOut } from "@clerk/nextjs";
import Header from "./components/header";

export default function Home() {
  return (
    <>
    <Header />
    <div className="grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20 font-[family-name:var(--font-geist-sans)] bg-purple-100 dark:bg-purple-950">
      <main className="flex flex-col gap-[32px] row-start-2 items-center">
      <div className="flex items-center gap-2">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="48"
            height="48"
            viewBox="0 0 24 24"
            fill="currentColor"
            className="text-rebeccapurple"
          >
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
          </svg>
          <span className="font-serif text-2xl">AdaptAItxt</span>
        </div>
        <div className="max-w-3xl mx-auto text-center">
        <p className="text-xl mb-6 font-medium">
          <span className="block">Messaging that <em>meets you</em> where you are.</span>
        </p>
        <p className="text-lg mb-6">
          AdaptAI Text is a smarter way to communicate — built to help neurodiverse individuals get the information they need <em>without overwhelm</em>. Whether you're navigating tasks, organizing your day, or just trying to stay in the loop, AdaptAI Text reshapes messages to match your communication style.
        </p>
        <ul className="text-center text-lg mb-8 list-none list-inside space-y-2">
          <li>✔️ Less pressure</li>
          <li>✔️ More clarity</li>
          <li>✔️ Messages that actually help</li>
        </ul>
        <p className="text-base italic text-gray-600">Built with empathy. Powered by AI.</p>
        <SignedIn>
          <p>Welcome back!</p>
        </SignedIn>
        <SignedOut>
          <p>Please sign in to continue.</p>
        </SignedOut>
      </div>
      </main>
      <footer className="row-start-3 flex gap-[24px] flex-wrap items-center justify-center">
        <div className="flex items-center gap-2">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="currentColor"
            className="text-rebeccapurple"
          >
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
          </svg>
          <span className="font-serif">SarahP.Studio</span>
        </div>

      </footer>
    </div>
    </>
  );
}
