import { HairstyleCard } from "@/components/HairstyleCard";
import { categories, hairstyles } from "@/data/hairstyles";

export default function GalleryPage() {
  return (
    <div className="site-shell py-10 md:py-14">
      <header className="mb-9 max-w-2xl">
        <p className="text-xs uppercase tracking-[0.25em] text-[#8a5f72]">Gallery</p>
        <h1 className="mt-2 text-4xl sm:text-5xl">Styles For Every Crown</h1>
        <p className="mt-3 text-[#5f4a53]">
          Browse our braids, wigs, and natural hair work. Every style is customized for your texture, face shape,
          and lifestyle.
        </p>
      </header>

      <div className="space-y-12">
        {categories.map((category) => {
          const items = hairstyles.filter((style) => style.category === category);

          return (
            <section key={category} className="space-y-5">
              <h2 className="text-2xl">{category}</h2>
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {items.map((style) => (
                  <HairstyleCard key={style.id} style={style} />
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
