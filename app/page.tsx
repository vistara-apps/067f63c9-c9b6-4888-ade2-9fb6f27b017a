import { TipJar } from '@/components/TipJar';

export default function Home() {
  const DEMO_STREAMER = '0xa23beff60ad1b91f35e91476475f9e3eba0897d7';

  return (
    <main className="min-h-screen py-12 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-extrabold mb-4">
            StreamJar
          </h1>
          <p className="text-xl text-gray-400">
            Send instant crypto tips to your favorite streamers
          </p>
        </div>

        <TipJar streamerAddress={DEMO_STREAMER} />
      </div>
    </main>
  );
}
