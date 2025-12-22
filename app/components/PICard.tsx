import Image from "next/image";
import { lab } from "../content/lab";

export default function PICard() {
  const { pi } = lab;

  return (
    <div className="flex items-center gap-6 rounded-2xl border p-6">
      <Image
        src={pi.photo}
        alt={pi.name}
        width={140}
        height={140}
        className="rounded-xl object-cover"
        priority
      />

      <div className="space-y-2">
        <div className="text-xl font-semibold">{pi.name}</div>
        <div className="text-slate-600">{pi.title}</div>

        {pi.links.scholar && (
          <a
            href={pi.links.scholar}
            target="_blank"
            rel="noreferrer"
            className="text-sm text-blue-600 hover:underline"
          >
            Google Scholar
          </a>
        )}
      </div>
    </div>
  );
}
