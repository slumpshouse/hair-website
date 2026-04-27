import Image from "next/image";
import type { HairstyleItem } from "@/data/hairstyles";

type HairstyleCardProps = {
  style: HairstyleItem;
};

export function HairstyleCard({ style }: HairstyleCardProps) {
  return (
    <article className="surface-card overflow-hidden">
      <div className="relative h-64">
        <Image src={style.image} alt={style.title} fill className="object-cover" />
      </div>
      <div className="space-y-2 p-4">
        <span className="inline-flex rounded-full bg-[#ffe3ef] px-3 py-1 text-xs font-semibold uppercase tracking-wide text-[#7a3352]">
          {style.category}
        </span>
        <h3 className="text-lg font-semibold">{style.title}</h3>
        <p className="text-sm text-[#5b444d]">
          {style.price} • {style.duration}
        </p>
      </div>
    </article>
  );
}
