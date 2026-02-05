export default function CTA() {
  return (
    <section className="px-20 pb-24">
      <div className="rounded-3xl bg-gradient-to-r from-blue-100 to-cyan-100 p-16 flex justify-between items-center">
        
        {/* LEFT SIDE */}
        <div className="max-w-xl">
          <p className="mb-4 bg-white px-4 py-1 inline-block rounded-full text-sm font-medium">
            ● Get In Touch
          </p>

          <h1 className="text-5xl font-bold mb-6">
            Let's Build Your <br />
            <span className="text-blue-600">Agentic Future</span>
          </h1>

          <p className="text-gray-700">
            Beyond automation. Agentic AI that thinks, acts, and delivers.
            The future is agentic.
          </p>
        </div>

        {/* RIGHT SIDE */}
        <div className="bg-white rounded-2xl shadow-lg p-10 w-[420px]">
          <h2 className="text-2xl font-semibold mb-2">
            Let's Build Together
          </h2>

          <p className="text-gray-500 mb-6">
            We'll get back to you within 24h hours
          </p>

          <input
            placeholder="Name"
            className="w-full border-b py-2 mb-4 outline-none"
          />

          <input
            placeholder="Contact Number"
            className="w-full border-b py-2 mb-4 outline-none"
          />

          <input
            placeholder="Email ID"
            className="w-full border-b py-2 mb-4 outline-none"
          />

          <textarea
            placeholder="Message"
            className="w-full border-b py-2 mb-6 outline-none"
          />

          <button className="w-full bg-black text-white py-3 rounded-lg">
            Submit
          </button>
        </div>

      </div>
    </section>
  );
}
