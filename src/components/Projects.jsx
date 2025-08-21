export default function Projects() {
  const projects = [
    {
      title: "My Portfolio",
      desc: "A personal portfolio showcasing my skills, projects, and contact details with a modern UI.",
      img: "/images/10.jpg",
      link: "https://your-portfolio-link.com",
    },
    {
      title: "Weather App",
      desc: "A real-time weather forecast app using a weather API to display current conditions.",
      img: "/images/12.jpg",
      link: "https://your-weather-app-link.com",
    },
    {
      title: "Yoga Website",
      desc: "A responsive yoga class website with schedule, gallery, and contact features.",
      img: "/images/13.jpg",
      link: "https://your-yoga-website-link.com",
    },
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 py-20 animate-fadeIn">
      <h2 className="text-3xl font-bold text-cyan-400 mb-10 text-center">
        Projects
      </h2>

      <div className="grid gap-8 md:grid-cols-3">
        {projects.map((p, i) => (
          <div
            key={i}
            className="bg-gray-900 rounded-lg shadow-lg overflow-hidden hover:shadow-cyan-400/50 transition duration-300"
          >
            <img
              src={p.img}
              alt={p.title}
              className="w-full h-48 object-cover hover:scale-105 transition-transform duration-300"
            />
            <div className="p-5 flex flex-col justify-between h-full">
              <div>
                <h3 className="text-xl font-bold text-white">{p.title}</h3>
                <p className="text-gray-400 mt-2">{p.desc}</p>
              </div>
              <a
                href={p.link}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-block px-4 py-2 bg-cyan-500 hover:bg-cyan-400 text-white rounded-lg text-sm font-medium transition"
              >
                View Project
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
