export default function Contact() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-900 px-4 py-20 animate-fadeIn">
      <div className="w-full max-w-2xl bg-gray-800 p-12 rounded-lg shadow-lg">
        <h2 className="text-4xl font-bold text-cyan-400 mb-8 text-center">Contact</h2>
        <form className="grid gap-6">
          <input
            type="text"
            placeholder="Name"
            className="p-4 border border-gray-700 rounded bg-gray-900 text-white text-lg focus:outline-none focus:border-cyan-400"
          />
          <input
            type="email"
            placeholder="Email"
            className="p-4 border border-gray-700 rounded bg-gray-900 text-white text-lg focus:outline-none focus:border-cyan-400"
          />
          <textarea
            placeholder="Message"
            rows="6"
            className="p-4 border border-gray-700 rounded bg-gray-900 text-white text-lg focus:outline-none focus:border-cyan-400"
          ></textarea>
          <button
            type="submit"
            className="bg-cyan-400 hover:bg-cyan-300 text-black px-6 py-4 rounded font-semibold text-lg transition"
          >
            Send
          </button>
        </form>
      </div>
    </div>
  );
}
