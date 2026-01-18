import RSVPForm from "../components/RSVPForm";

export default function Home() {
  return (
    <main className="min-h-screen flex items-center justify-center px-6">
      <section className="max-w-3xl text-center">
        <h1 className="text-5xl font-bold mb-6">
          Landing Page Title
        </h1>
        <p className="text-gray-600 text-lg mb-10">
          Short description goes here.
        </p>
        <RSVPForm />
      </section>
    </main>
  );
}
