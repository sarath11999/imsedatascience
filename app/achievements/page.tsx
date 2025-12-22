import Image from "next/image";
import { lab } from "../content/lab";

export default function AchievementsPage() {
  return (
    <div className="space-y-10">
      <h1 className="text-3xl font-bold">Achievements</h1>

      <div className="space-y-8">
        {lab.achievements.map((a, idx) => (
          <div key={idx} className="rounded-2xl border p-6 shadow-sm">
            {/* Title */}
            <div className="flex flex-wrap items-start justify-between gap-2">
              <h2 className="text-xl font-semibold">{a.title}</h2>
              <div className="text-sm text-slate-500">{a.date}</div>
            </div>

            {/* Issued by */}
            <div className="mt-1 text-sm text-slate-700">
              <span className="font-medium">Issued by</span>{" "}
              <span className="text-slate-600">{a.issuedBy}</span>
            </div>

            {/* Associated with */}
            <div className="mt-1 text-sm text-slate-700">
              <span className="font-medium">Associated with</span>{" "}
              <span className="text-slate-600">{a.associatedWith}</span>
            </div>

            {/* Paragraph text */}
            <div className="mt-4 space-y-2 text-slate-700">
              {a.paragraph.map((line: string, i: number) => (
                <p key={i}>{line}</p>
              ))}
            </div>

            {/* Images row */}
            {a.images && a.images.length > 0 && (
              <div className="mt-5 flex flex-wrap gap-3">
                {a.images.map((src: string) => (
                  <div
                    key={src}
                    className="overflow-hidden rounded-xl border bg-white"
                    style={{ width: 220 }}
                  >
                    <Image
                      src={src}
                      alt="achievement image"
                      width={800}
                      height={600}
                      className="h-32 w-full object-cover"
                    />
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
