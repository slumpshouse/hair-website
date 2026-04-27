import Image from "next/image";
import Link from "next/link";
import { HairstyleCard } from "@/components/HairstyleCard";
import { featuredHairstyles } from "@/data/hairstyles";

export default function Home() {
  return (
    <div className="py-10 md:py-14">
      <section className="site-shell">
        <div className="relative overflow-hidden rounded-[2rem] border border-white/60 bg-black/90 text-white shadow-2xl">
          <Image
            src="https://images.unsplash.com/photo-1527799820374-dcf8d9d4a388?auto=format&fit=crop&w=1900&q=80"
            alt="Close-up hairstyle hero"
            fill
            priority
            className="object-cover opacity-55"
          />
          <div className="relative z-10 px-7 py-16 sm:px-10 md:px-14 md:py-24">
            <p className="mb-4 text-xs uppercase tracking-[0.3em] text-[#ffd7e9]">Crown & Coil Studio</p>
            <h1 className="max-w-2xl text-4xl leading-tight sm:text-5xl md:text-6xl">
              Premium Hair Care With Signature Style
            </h1>
            <p className="mt-5 text-lg text-[#ffe7f1]">Braids, Wigs & Natural Hair</p>
            <Link className="brand-button mt-9" href="/booking">
              Book Now
            </Link>
          </div>
        </div>
      </section>

      <section className="site-shell mt-14 md:mt-20">
        <div className="mb-7 flex items-end justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.25em] text-[#8a5f72]">Featured Looks</p>
            <h2 className="mt-2 text-3xl sm:text-4xl">Client Favorites</h2>
          </div>
          <Link href="/gallery" className="hidden text-sm font-semibold text-[#b7396a] underline-offset-4 hover:underline sm:inline">
            View Full Gallery
          </Link>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {featuredHairstyles.map((style) => (
            <HairstyleCard key={style.id} style={style} />
          ))}
        </div>

        <div className="mt-8 sm:hidden">
          <Link href="/gallery" className="brand-button w-full">
            View Full Gallery
          </Link>
        </div>
      </section>
    </div>
  );
}
