import { BookingForm } from "@/components/BookingForm";

export default function BookingPage() {
  return (
    <div className="site-shell py-10 md:py-14">
      <header className="mb-8 max-w-2xl">
        <p className="text-xs uppercase tracking-[0.25em] text-[#8a5f72]">Booking</p>
        <h1 className="mt-2 text-4xl sm:text-5xl">Reserve Your Chair</h1>
        <p className="mt-3 text-[#5f4a53]">
          Appointments are currently by request. Fill out the form and we will confirm availability.
        </p>
      </header>

      <BookingForm />
    </div>
  );
}
