"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import { DayPicker } from "react-day-picker";
import { format, startOfDay } from "date-fns";
import "react-day-picker/style.css";

type BookingData = {
  service: string;
  date: string;
  time: string;
  name: string;
  phone: string;
  notes: string;
};

const services = ["Braids", "Wig Install", "Silk Press", "Natural Hair Styling", "Retwist"];

const times = [
  "09:00 AM",
  "10:00 AM",
  "11:00 AM",
  "01:00 PM",
  "02:00 PM",
  "03:00 PM",
  "04:00 PM",
  "05:00 PM",
];

const initialState: BookingData = {
  service: services[0],
  date: "",
  time: times[0],
  name: "",
  phone: "",
  notes: "",
};

export function BookingForm() {
  const [formData, setFormData] = useState<BookingData>(initialState);
  const [submitted, setSubmitted] = useState(false);
  const [dateError, setDateError] = useState(false);
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(undefined);
  const [showCalendar, setShowCalendar] = useState(false);
  const calendarRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (!calendarRef.current?.contains(event.target as Node)) {
        setShowCalendar(false);
      }
    }

    if (showCalendar) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [showCalendar]);

  function handleDateSelect(date?: Date) {
    if (!date) {
      return;
    }

    setSelectedDate(date);
    setDateError(false);
    setFormData((prev) => ({ ...prev, date: format(date, "yyyy-MM-dd") }));
    setShowCalendar(false);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!formData.date) {
      setDateError(true);
      return;
    }

    console.log("Booking submitted:", formData);
    setSubmitted(true);
    setDateError(false);
    setFormData(initialState);
    setSelectedDate(undefined);
  }

  return (
    <div className="surface-card p-6 sm:p-8">
      <h2 className="text-2xl">Book Your Appointment</h2>
      <p className="mt-2 text-sm text-[#634b56]">Share your service and preferred time. We will confirm by phone.</p>

      <form className="mt-6 grid gap-4" onSubmit={handleSubmit}>
        <label className="grid gap-2 text-sm font-semibold">
          Service
          <select
            className="rounded-xl border bg-white px-4 py-3 font-medium"
            value={formData.service}
            onChange={(event) => setFormData((prev) => ({ ...prev, service: event.target.value }))}
          >
            {services.map((service) => (
              <option key={service} value={service}>
                {service}
              </option>
            ))}
          </select>
        </label>

        <div className="grid gap-4 sm:grid-cols-2">
          <label className="grid gap-2 text-sm font-semibold">
            Date
            <div ref={calendarRef} className="relative">
              <button
                type="button"
                className={`flex w-full items-center justify-between rounded-xl border bg-white px-4 py-3 text-left ${
                  dateError ? "border-[#df4b77]" : ""
                }`}
                onClick={() => setShowCalendar((prev) => !prev)}
              >
                <span className={selectedDate ? "text-[#24171d]" : "text-[#846873]"}>
                  {selectedDate ? format(selectedDate, "MMMM d, yyyy") : "Select appointment date"}
                </span>
                <span aria-hidden className="text-xs font-semibold uppercase tracking-wider text-[#7a3352]">
                  Pick
                </span>
              </button>

              {dateError && <p className="mt-2 text-xs text-[#b12f57]">Please select a date.</p>}

              {showCalendar && (
                <div className="absolute left-0 top-[calc(100%+0.5rem)] z-30 w-[18.5rem] max-w-[88vw] rounded-2xl border bg-white p-3 shadow-xl">
                  <DayPicker
                    mode="single"
                    selected={selectedDate}
                    onSelect={handleDateSelect}
                    disabled={{ before: startOfDay(new Date()) }}
                    className="text-sm"
                    classNames={{
                      month: "space-y-3",
                      caption_label: "font-semibold text-[#3d2730]",
                      nav_button: "h-8 w-8 rounded-full border border-[#f4d9df] hover:bg-[#fff2f7]",
                      weekdays: "text-[#8d6a78]",
                      weekday: "text-xs font-semibold",
                      day: "h-9 w-9 rounded-full text-sm font-medium hover:bg-[#ffe3ef]",
                      today: "border border-[#dc4d84] text-[#b7396a]",
                      selected: "!bg-[#161316] !text-white hover:!bg-[#161316]",
                    }}
                  />
                </div>
              )}
            </div>
          </label>

          <label className="grid gap-2 text-sm font-semibold">
            Time
            <select
              className="rounded-xl border bg-white px-4 py-3 font-medium"
              value={formData.time}
              onChange={(event) => setFormData((prev) => ({ ...prev, time: event.target.value }))}
            >
              {times.map((time) => (
                <option key={time} value={time}>
                  {time}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <label className="grid gap-2 text-sm font-semibold">
            Name
            <input
              type="text"
              required
              placeholder="Your full name"
              className="rounded-xl border bg-white px-4 py-3"
              value={formData.name}
              onChange={(event) => setFormData((prev) => ({ ...prev, name: event.target.value }))}
            />
          </label>

          <label className="grid gap-2 text-sm font-semibold">
            Phone Number
            <input
              type="tel"
              required
              placeholder="(555) 123-4567"
              className="rounded-xl border bg-white px-4 py-3"
              value={formData.phone}
              onChange={(event) => setFormData((prev) => ({ ...prev, phone: event.target.value }))}
            />
          </label>
        </div>

        <label className="grid gap-2 text-sm font-semibold">
          Notes (Optional)
          <textarea
            rows={4}
            placeholder="Tell us your preferred style, hair length, or inspiration."
            className="rounded-xl border bg-white px-4 py-3"
            value={formData.notes}
            onChange={(event) => setFormData((prev) => ({ ...prev, notes: event.target.value }))}
          />
        </label>

        <button className="brand-button mt-2 w-full sm:w-fit" type="submit">
          Submit Booking
        </button>
      </form>

      {submitted && (
        <p className="mt-5 rounded-xl border border-[#fac8db] bg-[#fff4f8] px-4 py-3 text-sm font-medium text-[#8a3155]">
          Thanks! Your request was sent. We will contact you shortly.
        </p>
      )}
    </div>
  );
}
