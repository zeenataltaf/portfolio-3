export default function Contact() {
  return (
    <section className="max-w-xl mx-auto py-24">
      <h2 className="text-4xl font-bold mb-6">Contact</h2>

      <form className="space-y-4">
        <input className="w-full p-3 bg-slate-800 rounded" placeholder="Name" />
        <input className="w-full p-3 bg-slate-800 rounded" placeholder="Email" />
        <textarea className="w-full p-3 bg-slate-800 rounded" placeholder="Message" />
        <button className="bg-cyan-500 px-6 py-3 rounded font-semibold">
          Send
        </button>
      </form>
    </section>
  );
}
