"use client";

import { submitRSVP } from "../app/actions";

export default function RSVPForm() {
  return (
    <form
      action={submitRSVP}
      className="flex gap-4 justify-center"
      suppressHydrationWarning
    >
      <input
        type="email"
        name="email"
        required
        placeholder="Enter your email"
        className="border px-4 py-3 rounded w-72"
      />
      <button
        type="submit"
        className="bg-black text-white px-6 py-3 rounded"
      >
        RSVP
      </button>
    </form>
  );
}
