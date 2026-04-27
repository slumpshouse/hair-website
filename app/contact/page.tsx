const contactDetails = [
  { label: "Phone", value: "(555) 018-2299" },
  { label: "Instagram", value: "@crownandcoilstudio" },
  { label: "Location", value: "Atlanta, Georgia" },
  { label: "Business Hours", value: "Tue - Sat, 9:00 AM - 6:00 PM" },
];

export default function ContactPage() {
  return (
    <div className="site-shell py-10 md:py-14">
      <header className="mb-8 max-w-2xl">
        <p className="text-xs uppercase tracking-[0.25em] text-[#8a5f72]">Contact</p>
        <h1 className="mt-2 text-4xl sm:text-5xl">Let&apos;s Plan Your Next Look</h1>
        <p className="mt-3 text-[#5f4a53]">Reach out directly for custom requests, bridal styling, or same-week openings.</p>
      </header>

      <div className="grid gap-4 sm:grid-cols-2">
        {contactDetails.map((detail) => (
          <article key={detail.label} className="surface-card p-6">
            <h2 className="text-sm uppercase tracking-[0.2em] text-[#8a5f72]">{detail.label}</h2>
            <p className="mt-2 text-lg font-semibold text-[#24171d]">{detail.value}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
