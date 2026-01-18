"use server";

export async function submitRSVP(formData: FormData) {
  const email = formData.get("email");

  if (!email) return;

  await fetch(
    "https://api.airtable.com/v0/appwsMaF2HlxCTYk7/RSVP",
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.AIRTABLE_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        records: [
          {
            fields: {
              Email: email,
            },
          },
        ],
      }),
    }
  );
}
