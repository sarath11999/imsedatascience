import { lab } from "../content/lab";

export default function ResearchPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Research & Projects</h1>

      <p className="max-w-3xl text-slate-700">
        Our lab works on data-driven methods across machine learning, computer
        vision, agriculture analytics, healthcare AI, and time series
        forecasting.
      </p>

      <div className="grid gap-4 md:grid-cols-2">
        {lab.projects.map((p) => (
          <div key={p.title} className="rounded-2xl border p-5 shadow-sm">
            <div className="text-xs text-slate-500">{p.area}</div>
            <div className="mt-1 font-semibold">{p.title}</div>
            <p className="mt-2 text-sm text-slate-700">{p.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
