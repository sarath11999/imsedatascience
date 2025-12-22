import { lab } from "../content/lab";

export default function JoinPage() {
  const subject = "Prospective student – UTA IMSE Data Science & AI Lab";
  const body =
    `Hello Dr. Wang,%0D%0A%0D%0A` +
    `My name is [Your Name]. I am interested in joining your lab.%0D%0A%0D%0A` +
    `Research interests: [e.g., ML / CV / Time Series]%0D%0A` +
    `Program: [PhD/MS], Department: [IMSE/CS/etc.]%0D%0A` +
    `Expected graduation: [Month Year]%0D%0A%0D%0A` +
    `I have attached my resume/CV for your review.%0D%0A%0D%0A` +
    `Thank you,%0D%0A` +
    `[Your Name]%0D%0A` +
    `[Phone]%0D%0A` +
    `[LinkedIn/GitHub]`;

  const mailto = `mailto:${lab.pi.links.email}?subject=${encodeURIComponent(
    subject
  )}&body=${body}`;

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Join Us</h1>

      <p className="max-w-3xl text-slate-700">
        We are always looking for motivated students interested in machine
        learning, computer vision, healthcare AI, agriculture analytics, and
        time series forecasting.
      </p>

      <div className="rounded-2xl border p-5 space-y-4">
        <h2 className="font-semibold">How to apply</h2>
        <ul className="list-disc pl-5 text-slate-700 space-y-1">
          <li>Attach your CV/Resume (PDF preferred)</li>
          <li>Short statement of interests (2–5 sentences)</li>
          <li>Links to GitHub / portfolio (optional)</li>
        </ul>

        <div className="flex flex-wrap gap-3 pt-2">
          <a
            href={mailto}
            className="rounded-lg bg-slate-900 px-4 py-2 text-white text-sm"
          >
            Email CV to Dr. Wang
          </a>

          <a
            href={`mailto:${lab.pi.links.email}`}
            className="rounded-lg border px-4 py-2 text-sm"
          >
            Open blank email
          </a>
        </div>

        <p className="text-sm text-slate-600">
          Email: <span className="font-medium">{lab.pi.links.email}</span>
        </p>
      </div>
    </div>
  );
}
