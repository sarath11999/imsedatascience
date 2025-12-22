import { lab } from "../content/lab";

export default function ContactPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Contact</h1>

      <div className="rounded-2xl border p-5 space-y-2">
        <div className="font-semibold">{lab.labName}</div>
        <div className="text-slate-700">{lab.department}</div>
        <div className="text-slate-700">{lab.university}</div>
        <div className="text-sm text-slate-600">
          Woolf Hall 420, email: imseinfo@uta.edu
        </div>
      </div>
    </div>
  );
}
