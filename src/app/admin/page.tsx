import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Console",
  robots: { index: false, follow: false },
};

export default function AdminPage() {
  return (
    <main className="u-wrap py-32">
      <h1 className="text-3xl text-petri-950">Admin console unavailable</h1>
      <p className="mt-4 text-slate-cool">The site currently runs without a database. Content can be updated in the repository.</p>
    </main>
  );
}
