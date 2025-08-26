export default function LandingPage() {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen bg-gray-50">
      <section className="text-center max-w-xl px-6 py-12 bg-white rounded-lg shadow-md">
        <h1 className="text-4xl font-bold mb-4 text-gray-900">
          Welcome to TypeGame!
        </h1>
        <p className="text-lg text-gray-700 mb-8">
          Sharpen your typing skills with fun and challenging games. Compete
          with friends, track your progress, and become a typing master!
        </p>
        <a
          href="/game"
          className="inline-block px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition"
        >
          Start Playing
        </a>
      </section>
    </main>
  );
}
