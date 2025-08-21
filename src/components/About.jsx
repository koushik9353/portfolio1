export default function About() {
  return (
    <section id="about" className="bg-gray-900 py-20 px-4">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-10">
        
        {/* Profile Image */}
        <div className="w-48 h-48 rounded-full overflow-hidden border-4 border-cyan-500 shadow-lg">
          <img
            src="/images/1.jpg" // change to your image path
            alt="Koushik MC"
            className="w-full h-full object-cover"
          />
        </div>

        {/* About Content */}
        <div className="flex-1 text-center md:text-left">
          <h2 className="text-4xl font-bold text-cyan-400 mb-4">About Me</h2>
          <p className="text-gray-300 leading-relaxed">
            I’m a passionate web developer with a strong focus on creating fast,
            responsive, and visually appealing websites using modern
            technologies. I have experience working with HTML, CSS, JavaScript,
            and frameworks like React and Tailwind CSS to bring ideas to life
            with clean, efficient code. My goal is to design immersive digital
            experiences that not only look great but also provide seamless
            functionality across devices.  
            <br /><br />
            Beyond coding, I’m constantly learning new tools, experimenting with
            creative design approaches, and staying updated with industry trends
            to ensure my work remains innovative and impactful. Whether it’s
            building a personal  portfolio, a real-time application, or a
            business website, I aim to deliver projects that leave a lasting
            impression.
          </p>
        </div>
      </div>
    </section>
  );
}
