import Image from "next/image";

export default function Home() {
  return (
    <main className="bg-black text-white min-h-screen font-sans">
      
      {/* NAVBAR */}
      <nav className="flex justify-between items-center px-8 py-4 border-b border-gray-800">
        <h1 className="text-xl font-bold tracking-widest">ARYAN</h1>
        <div className="space-x-6 text-sm">
          <a href="#about" className="hover:text-gray-400">About</a>
          <a href="#projects" className="hover:text-gray-400">Projects</a>
          <a href="#contact" className="hover:text-gray-400">Contact</a>
        </div>
      </nav>

      {/* HERO */}
      <section className="flex flex-col items-center justify-center text-center h-[80vh] px-6">
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight">
          BUILT DIFFERENT
        </h1>
        <p className="mt-4 text-gray-400 max-w-xl">
          Developer. Creator. Engineer. Turning ideas into reality with code.
        </p>

        <button className="mt-8 px-6 py-3 border border-white hover:bg-white hover:text-black transition-all duration-300">
          View Work
        </button>
      </section>

      {/* ABOUT */}
      <section id="about" className="px-8 py-20 border-t border-gray-800">
        <h2 className="text-3xl font-bold mb-6">About Me</h2>
        <p className="text-gray-400 max-w-2xl leading-relaxed">
          I'm a Computer Science student who builds clean, powerful digital
          experiences. I focus on performance, simplicity, and real-world impact.
        </p>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="px-8 py-20 border-t border-gray-800">
        <h2 className="text-3xl font-bold mb-10">Projects</h2>

        <div className="grid md:grid-cols-3 gap-6">
          
          {/* CARD */}
          <div className="border border-gray-800 p-6 hover:border-white transition">
            <h3 className="text-xl font-semibold mb-2">Project One</h3>
            <p className="text-gray-400 text-sm">
              A powerful web app built with modern tech.
            </p>
          </div>

          <div className="border border-gray-800 p-6 hover:border-white transition">
            <h3 className="text-xl font-semibold mb-2">Project Two</h3>
            <p className="text-gray-400 text-sm">
              Minimal UI with strong backend logic.
            </p>
          </div>

          <div className="border border-gray-800 p-6 hover:border-white transition">
            <h3 className="text-xl font-semibold mb-2">Project Three</h3>
            <p className="text-gray-400 text-sm">
              Experimenting with design + performance.
            </p>
          </div>

        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="px-8 py-20 border-t border-gray-800 text-center">
        <h2 className="text-3xl font-bold mb-4">Contact</h2>
        <p className="text-gray-400 mb-6">
          Let’s build something real.
        </p>

        <button className="px-6 py-3 border border-white hover:bg-white hover:text-black transition-all">
          Say Hello
        </button>
      </section>

      {/* FOOTER */}
      <footer className="text-center py-6 text-gray-600 border-t border-gray-800">
        © 2026 Aryan Dutt
      </footer>

    </main>
  );
}
