export function Footer() {
  return (
    <footer className="mt-16 border-t border-white/70 bg-white/70 py-10">
      <div className="site-shell flex flex-col items-center justify-between gap-3 text-center text-sm text-[#6f5660] sm:flex-row sm:text-left">
        <p>© {new Date().getFullYear()} Crown & Coil Studio</p>
        <p>Designed for beauty, built for bookings.</p>
      </div>
    </footer>
  );
}
