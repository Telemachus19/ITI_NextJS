import HomeComponent from "@/components/HomeComponent";
import Head from "next/head";

export default function Home() {
  return (
    <>
      <Head>
        <title>Next.js Course Demo Portal</title>
        <meta name="description" content="A premium demo application showing ISR, SSR, Routing, filtration and sorting in Next.js Pages Router." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <div className="container py-5">
        <header className="mb-5 text-center position-relative py-5 rounded-4 hero-banner">
          <div className="hero-gradient-overlay"></div>
          <div className="position-relative z-index-2 px-3">
            <h1 className="display-3 fw-extrabold text-white mb-3" style={{ letterSpacing: '-1.5px' }}>
              Next.js Masterclass Portal
            </h1>
            <p className="fs-5 text-white-50 max-w-700 mx-auto">
              Explore dynamic layouts, hybrid data fetching strategies (ISR/SSR), responsive filtration, and state-of-the-art styling integrations.
            </p>
          </div>
        </header>

        <main className="z-index-2">
          <HomeComponent />
        </main>
      </div>
    </>
  );
}
