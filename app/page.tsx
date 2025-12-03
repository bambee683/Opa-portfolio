"use client";
import Link from "next/link";
import Image from "next/image";
import React from 'react';

interface PortfolioItem {
  id: number;
  title: string;
  description: string;
  link: string;
  image: string;
  openInNewTab: boolean;
}

interface SkillItem {
  id: number;
  title: string;
  description: string;
  icon: string; 
}

const SOLID_BG_COLOR_HEX = "#3E3E3E"; 

const BACKGROUND_COLOR = `bg-[${SOLID_BG_COLOR_HEX}]`; 
const CARD_BG_COLOR = "bg-[#4A4035]";  
const TEXT_COLOR = "text-white";        
const ACCENT_COLOR_CLASS = "text-[#C44F3F]"; 
const BORDER_ACCENT_COLOR = "border-[#9C4336]"; 
const HOVER_ACCENT_COLOR_CLASS = "hover:bg-[#8F392B]"; 
const BLOCKY_BORDER = "border-2 border-[#A0A0A0]/90"; 
const BLOCKY_BORDER_SM = "border border-[#A0A0A0]/90"; 
const BLOCKY_DIVIDER = "border-[#A0A0A0]/70 border-2"; 
const NAME = "LENJOHN OPALONG";
const heroImage = "/oplong.jpg"; 

const solidBackgroundStyle = {
  backgroundColor: SOLID_BG_COLOR_HEX,
};

const portfolioItems: PortfolioItem[] = [
  {
    id: 2,
    title: "FCFS Scheduler Simulator",
    description: "A simulator for the First-Come, First-Served (FCFS) CPU scheduling algorithm, visualizing process execution.",
    link: "/projects/fcfs",
    image: "/7-evelyn.png", 
    openInNewTab: true,
  },
  {
    id: 3,
    title: "Bisakol Shop E-Commerce Shop",
    description: "A simple e-commerce site mock-up featuring product browsing, search, cart, and secure checkout process.",
    link: "https://bisakolshop.vercel.app/",
    image: "/7-evelyn.png", 
    openInNewTab: true,
  },
];

const skillItems: SkillItem[] = [
  { id: 1, title: "Front-end Development", description: "Building responsive and performant UIs using React and Next.js.", icon: '💻' },
  { id: 2, title: "UI/UX Design", description: "Designing intuitive user experiences and visually appealing interfaces.", icon: '🎨' },
  { id: 3, title: "Back-end Integration", description: "Connecting the front-end to APIs and databases using Node.js.", icon: '⚙️' },
  { id: 4, title: "Database Management", description: "Experience with PostgreSQL, MongoDB, and optimizing data retrieval.", icon: '🗄️' },
  { id: 5, title: "Cloud Deployment", description: "Deploying and managing applications on Vercel and Netlify.", icon: '☁️' },
  { id: 6, title: "Technical Writing", description: "Creating clear documentation and guides for complex features.", icon: '📝' },
];

export default function Home(): React.JSX.Element {
  return (
    <main className={`min-h-screen ${TEXT_COLOR} font-mono`} style={solidBackgroundStyle as React.CSSProperties}>
      
      <nav className={`flex items-center justify-between py-4 px-4 md:px-8 max-w-5xl mx-auto ${BACKGROUND_COLOR} sticky top-0 z-10`}>
        <div className="flex items-center">
          <span className={`font-extrabold text-xl tracking-wider ${TEXT_COLOR} ${BLOCKY_BORDER} p-1 ${ACCENT_COLOR_CLASS}`}>L J</span>
        </div>
        <div className="hidden md:flex space-x-4">
          {['Home','About','Skills','Portfolio','Contact'].map(item => (
            <Link key={item} href={`#${item.toLowerCase()}`} className={`text-xs font-bold p-1 ${BLOCKY_BORDER} border-gray-500 hover:border-white transition-colors`}>
              {item.toUpperCase()}
            </Link>
          ))}
        </div>
        <div className="md:hidden flex items-center">
          <button className="text-white">☰</button>
        </div>
      </nav>

      <div className="max-w-5xl mx-auto p-4 md:p-8 relative">

        <section className={`py-12 flex flex-col-reverse lg:flex-row items-center justify-between relative min-h-[50vh]`}>
          <div className="lg:w-3/5 mb-6 lg:mb-0 bg-black/50 p-4 border-gray-800">
            <h1 className={`text-3xl sm:text-4xl md:text-5xl font-extrabold mb-2 ${ACCENT_COLOR_CLASS} border-b-2 border-white/50 pb-1`}>HELLO WORLD!</h1>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold mb-2">I Am <span className={`${ACCENT_COLOR_CLASS}`}>{NAME}</span></h2>
            <p className="text-sm sm:text-base text-white/90 mb-6 max-w-md">I'm a Web Developer with over 5 years of experience creating websites, graphics, and more...</p>
            <div className="flex space-x-4">
              <Link href="#portfolio" className={`bg-[#9C4336] ${BORDER_ACCENT_COLOR} ${BLOCKY_BORDER} ${TEXT_COLOR} text-sm font-bold px-4 py-1.5 transition-colors ${HOVER_ACCENT_COLOR_CLASS}`}>MINE PORTFOLIO</Link>
            </div>
          </div>
          <div className="lg:w-2/5 flex justify-center lg:justify-end relative h-[250px] w-full lg:h-[350px] lg:w-[300px] border-[#A0A0A0]">
            <div className="absolute top-0 right-0 w-full h-full lg:w-[300px] overflow-hidden">
              <Image src={heroImage} alt={`${NAME} Illustration`} fill objectFit="cover" className="opacity-90 object-top image-rendering-pixelated" priority/>
            </div>
          </div>
        </section>

        <hr className={`${BLOCKY_DIVIDER} my-12`} />

        <section id="about" className={`my-12 flex flex-col items-start p-3 ${CARD_BG_COLOR} ${BLOCKY_BORDER} border-[#A0A0A0]`}>
          <div className="w-full">
            <h2 className={`text-xs tracking-widest ${ACCENT_COLOR_CLASS} mb-1`}>CRAFTING DEEPER</h2>
            <h3 className="text-3xl sm:text-4xl font-extrabold mb-3 border-b-2 border-white/50 pb-1">I AM AVAILABLE FOR <span className={ACCENT_COLOR_CLASS}>BUILDING BLOCKS</span></h3>
            <p className="text-sm sm:text-base text-white/80 leading-relaxed mb-4 max-w-3xl">
              I'm {NAME}, a Web Developer transforming concepts into functional and visually immersive digital experiences.
            </p>
          </div>
        </section>

        <hr className={`${BLOCKY_DIVIDER} my-12`} />

        <section id="skills" className="my-12">
          <div className="mb-8">
            <h2 className={`text-xs tracking-widest ${ACCENT_COLOR_CLASS} mb-1`}>MINING FOR MASTERY</h2>
            <h3 className={`text-3xl sm:text-4xl font-extrabold ${TEXT_COLOR} border-b-2 border-white/50 pb-1`}>SKILL <span className={ACCENT_COLOR_CLASS}></span> INVENTORY</h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {skillItems.map(skill => (
              <div key={skill.id} className={`${CARD_BG_COLOR} ${BLOCKY_BORDER} border-[#A0A0A0] p-4 transition-all duration-300 hover:scale-[1.02] hover:shadow-[5px_5px_0_0_#C44F3F]`}>
                <div className="flex items-start mb-2">
                  <span className="text-3xl mr-3 leading-none select-none">{skill.icon}</span>
                  <h4 className={`text-xl sm:text-2xl font-bold ${ACCENT_COLOR_CLASS}`}>{skill.title}</h4>
                </div>
                <p className="text-sm text-white/80">{skill.description}</p>
              </div>
            ))}
          </div>
        </section>

        <hr className={`${BLOCKY_DIVIDER} my-12`} />

        <section id="portfolio" className="my-12">
          <div className="mb-8 text-center">
            <h2 className={`text-xs tracking-widest ${ACCENT_COLOR_CLASS} mb-1`}>MINE WORK</h2>
            <h3 className="text-3xl sm:text-4xl font-extrabold border-b-2 border-white/50 pb-1 inline-block">
              RECENT PROJECTS <span className={ACCENT_COLOR_CLASS}>BLUEPRINTS</span>
            </h3>
          </div>

          <div className="flex flex-col items-center space-y-6 mt-8">
            {portfolioItems.map(project => (
              <Link
                key={project.id}
                href={project.link}
                target={project.openInNewTab ? "_blank" : "_self"}
                rel={project.openInNewTab ? "noopener noreferrer" : ""}
                className={`
                  w-full max-w-xl
                  bg-[#C44F3F]
                  text-white
                  py-5
                  px-6
                  rounded-md
                  text-lg font-bold
                  text-center
                  ${BLOCKY_BORDER}
                  border-[#A0A0A0]/90
                  shadow-md
                  transition-all
                  hover:bg-[#8F392B]
                  hover:shadow-[4px_4px_0_0_#9C4336]
                `}
              >
                {project.title}
              </Link>
            ))}
          </div>
        </section>

        <hr className={`${BLOCKY_DIVIDER} my-12`} />

        <section id="contact" className={`my-12 p-8 ${CARD_BG_COLOR} ${BLOCKY_BORDER} border-[#A0A0A0]`}>
          <div className="max-w-3xl mx-auto text-center mb-8">
            <h2 className={`text-xs tracking-widest ${ACCENT_COLOR_CLASS} mb-2`}>LET'S CONNECT</h2>
            <h3 className="text-3xl sm:text-4xl font-extrabold mb-2 border-b-2 border-white/50 pb-2">CONTACT <span className={ACCENT_COLOR_CLASS}>ME</span></h3>
            <p className="text-white/80 text-sm sm:text-base">
              Have a project in mind or just want to say hi? Fill out the form below and I’ll get back to you as soon as possible.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto">
            <div className="flex flex-col justify-start space-y-4">
              <div className="flex items-center space-x-3">
                <span className="text-2xl">📧</span>
                <p className="text-white/80">lenjohnoplong@gmail.com</p>
              </div>
              <div className="flex items-center space-x-3">
                <span className="text-2xl">📱</span>
                <p className="text-white/80">09506513151</p>
              </div>
              <div className="flex items-center space-x-3">
                <span className="text-2xl">📍</span>
                <p className="text-white/80">Cordova, Cebu, Philippines</p>
              </div>
            </div>

            <form className="flex flex-col space-y-3">
              <input 
                type="text" 
                placeholder="Your Name" 
                className={`w-full p-3 text-sm bg-[${SOLID_BG_COLOR_HEX}] ${BLOCKY_BORDER} border-gray-700 placeholder-white/50 focus:border-[#C44F3F] focus:ring-0 outline-none transition-colors`} 
              />
              <input 
                type="email" 
                placeholder="Your Email" 
                className={`w-full p-3 text-sm bg-[${SOLID_BG_COLOR_HEX}] ${BLOCKY_BORDER} border-gray-700 placeholder-white/50 focus:border-[#C44F3F] focus:ring-0 outline-none transition-colors`} 
              />
              <textarea 
                placeholder="Your Message" 
                rows={5} 
                className={`w-full p-3 text-sm bg-[${SOLID_BG_COLOR_HEX}] ${BLOCKY_BORDER} border-gray-700 placeholder-white/50 focus:border-[#C44F3F] focus:ring-0 outline-none transition-colors`} 
              />
              <button 
                type="submit" 
                className={`w-full bg-[#C44F3F] ${TEXT_COLOR} font-bold px-4 py-3 text-sm ${BLOCKY_BORDER} border-[#9C4336] ${HOVER_ACCENT_COLOR_CLASS} transition-colors`}
              >
                SEND MESSAGE
              </button>
            </form>
          </div>
        </section>
      </div>

      <footer className={`border-t-4 border-white/50 py-4 text-center text-xs text-white/70 ${BACKGROUND_COLOR}`}>
        <p>&copy; {new Date().getFullYear()} **{NAME}**. All blocks reserved.</p>
      </footer>
    </main>
  );  
}
