import Link from "next/link";
import { lab } from "./content/lab";

export default function Home() {
  const featured = lab.projects.slice(0, 3);

  return (
    <div className="space-y-12">
      <section className="space-y-4">
        <p className="text-sm text-slate-600">
          {lab.university} • {lab.department}
        </p>

        <h1 className="text-4xl font-bold tracking-tight">{lab.labName}</h1>

        <p className="max-w-2xl text-lg text-slate-700">
          We build machine learning systems for real-world impact in
          agriculture, healthcare, computer vision, and time series forecasting.
        </p>

        <div className="flex flex-wrap gap-2 pt-2">
          {lab.keywords.map((k) => (
            <span
              key={k}
              className="rounded-full border px-3 py-1 text-sm text-slate-700"
            >
              {k}
            </span>
          ))}
        </div>

        <div className="pt-4 flex gap-3">
          <Link
            href="/research"
            className="rounded-lg bg-slate-900 px-4 py-2 text-white text-sm"
          >
            View Research
          </Link>
          <Link href="/join" className="rounded-lg border px-4 py-2 text-sm">
            Join the Lab
          </Link>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Featured Projects</h2>
        <div className="grid gap-4 md:grid-cols-3">
          {featured.map((p) => (
            <div key={p.title} className="rounded-2xl border p-5 shadow-sm">
              <div className="text-xs text-slate-500">{p.area}</div>
              <div className="mt-1 font-semibold">{p.title}</div>
              <p className="mt-2 text-sm text-slate-700">{p.description}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
