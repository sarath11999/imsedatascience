import Image from "next/image";
import PICard from "../components/PICard";
import { lab } from "../content/lab";

export default function PeoplePage() {
  return (
    <div className="space-y-10">
      <h1 className="text-3xl font-bold">People</h1>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold">Principal Investigator</h2>
        <PICard />
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold">Students</h2>

        <div className="grid gap-4 md:grid-cols-2">
          {lab.members.map((m) => (
            <div
              key={m.name}
              className="flex items-center gap-4 rounded-2xl border p-5"
            >
              {m.photo && (
                <img
                  src={m.photo}
                  alt={m.name}
                  className="h-16 w-16 rounded-xl object-cover"
                />
              )}

              <div className="flex-1">
                <div className="font-semibold">{m.name}</div>
                <div className="text-sm text-slate-600">{m.role}</div>

                <div className="mt-2 flex gap-3 text-sm">
                  {m.links?.linkedin && (
                    <a
                      href={m.links.linkedin}
                      target="_blank"
                      rel="noreferrer"
                      className="text-blue-600 hover:underline"
                    >
                      LinkedIn
                    </a>
                  )}
                  {m.links?.github && (
                    <a
                      href={m.links.github}
                      target="_blank"
                      rel="noreferrer"
                      className="text-blue-600 hover:underline"
                    >
                      GitHub
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold">Alumni</h2>

        <div className="grid gap-4 md:grid-cols-2">
          {lab.alumni.map((a) => (
            <div
              key={a.name}
              className="flex items-center gap-4 rounded-2xl border p-5"
            >
              {a.photo && (
                <Image
                  src={a.photo}
                  alt={a.name}
                  width={72}
                  height={72}
                  className="rounded-xl object-cover"
                />
              )}

              <div className="flex-1">
                <div className="font-semibold">{a.name}</div>
                <div className="text-sm text-slate-600">{a.role}</div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
