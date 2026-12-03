import { FadeIn } from '../ui/FadeIn';
import { AnimatedText } from '../ui/AnimatedText';
import { ContactButton } from '../ui/ContactButton';

function NeuralOrbGraphic() {
  return (
    <svg viewBox="0 0 180 180" fill="none" className="w-full h-auto opacity-85">
      <defs>
        <radialGradient id="orbA" cx="35%" cy="30%" r="65%">
          <stop offset="0%" stopColor="#BBCCD7" />
          <stop offset="55%" stopColor="#646973" />
          <stop offset="100%" stopColor="#141418" />
        </radialGradient>
      </defs>
      <circle cx="90" cy="90" r="64" fill="url(#orbA)" />
      <ellipse
        cx="90"
        cy="90"
        rx="82"
        ry="24"
        transform="rotate(-22 90 90)"
        stroke="#D7E2EA"
        strokeOpacity="0.4"
        strokeWidth="2"
      />
      <circle cx="152" cy="64" r="6" fill="#B600A8" />
    </svg>
  );
}

function TensorCubeGraphic() {
  return (
    <svg viewBox="0 0 180 180" fill="none" className="w-full h-auto opacity-85">
      <defs>
        <linearGradient id="cubeA" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#BBCCD7" />
          <stop offset="100%" stopColor="#262930" />
        </linearGradient>
        <linearGradient id="cubeB" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#B600A8" stopOpacity="0.8" />
          <stop offset="100%" stopColor="#18011F" />
        </linearGradient>
      </defs>
      <polygon points="90,20 154,56 90,92 26,56" fill="url(#cubeA)" />
      <polygon points="26,56 90,92 90,160 26,124" fill="#1E2028" stroke="#646973" strokeOpacity="0.5" />
      <polygon points="154,56 90,92 90,160 154,124" fill="url(#cubeB)" />
    </svg>
  );
}

function PrismNodeGraphic() {
  return (
    <svg viewBox="0 0 180 180" fill="none" className="w-full h-auto opacity-85">
      <defs>
        <linearGradient id="prismA" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#D7E2EA" />
          <stop offset="50%" stopColor="#7621B0" />
          <stop offset="100%" stopColor="#0C0C0C" />
        </linearGradient>
      </defs>
      <rect
        x="42"
        y="42"
        width="96"
        height="96"
        rx="28"
        transform="rotate(24 90 90)"
        fill="url(#prismA)"
      />
      <rect
        x="58"
        y="58"
        width="64"
        height="64"
        rx="18"
        transform="rotate(-14 90 90)"
        stroke="#D7E2EA"
        strokeOpacity="0.45"
        strokeWidth="2"
      />
    </svg>
  );
}

function TorusSphereGraphic() {
  return (
    <svg viewBox="0 0 180 180" fill="none" className="w-full h-auto opacity-85">
      <defs>
        <linearGradient id="torusA" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#BE4C00" stopOpacity="0.85" />
          <stop offset="50%" stopColor="#7621B0" />
          <stop offset="100%" stopColor="#BBCCD7" />
        </linearGradient>
      </defs>
      <circle cx="90" cy="90" r="56" stroke="url(#torusA)" strokeWidth="26" />
      <circle cx="90" cy="90" r="24" stroke="#D7E2EA" strokeOpacity="0.25" strokeWidth="2" />
    </svg>
  );
}

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative min-h-screen flex flex-col items-center justify-center px-5 sm:px-8 md:px-10 py-24 overflow-hidden bg-[#0C0C0C]"
    >
      {/* Four Corner 3D Accents */}
      <FadeIn
        delay={0.1}
        x={-80}
        y={0}
        duration={0.9}
        className="pointer-events-none absolute top-[4%] left-[1%] sm:left-[2%] md:left-[4%] w-[110px] sm:w-[150px] md:w-[200px]"
      >
        <NeuralOrbGraphic />
      </FadeIn>

      <FadeIn
        delay={0.25}
        x={-80}
        y={0}
        duration={0.9}
        className="pointer-events-none absolute bottom-[8%] left-[3%] sm:left-[6%] md:left-[10%] w-[95px] sm:w-[135px] md:w-[175px]"
      >
        <TensorCubeGraphic />
      </FadeIn>

      <FadeIn
        delay={0.15}
        x={80}
        y={0}
        duration={0.9}
        className="pointer-events-none absolute top-[4%] right-[1%] sm:right-[2%] md:right-[4%] w-[110px] sm:w-[150px] md:w-[200px]"
      >
        <PrismNodeGraphic />
      </FadeIn>

      <FadeIn
        delay={0.3}
        x={80}
        y={0}
        duration={0.9}
        className="pointer-events-none absolute bottom-[8%] right-[3%] sm:right-[6%] md:right-[10%] w-[120px] sm:w-[160px] md:w-[210px]"
      >
        <TorusSphereGraphic />
      </FadeIn>

      {/* Center Content */}
      <div className="relative z-10 flex flex-col items-center">
        <div className="flex flex-col items-center gap-10 sm:gap-14 md:gap-16">
          <FadeIn delay={0} y={40}>
            <h2
              className="hero-heading font-black uppercase leading-none tracking-tight text-center"
              style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
            >
              About me
            </h2>
          </FadeIn>

          <AnimatedText
            text="I'm Rishi Phadale, a Computer Engineering student at VIT Mumbai with a 9.91 CGPA, focused on AI, Machine Learning, and Data Science. From building RAG pipelines and multilingual LLMs to full-stack intelligent products, I love turning complex data into reliable real-world systems."
            className="text-[#D7E2EA] font-medium text-center leading-relaxed max-w-[560px]"
            style={{ fontSize: 'clamp(1rem, 2vw, 1.35rem)' }}
          />
        </div>

        <div className="mt-16 sm:mt-20 md:mt-24 flex flex-col items-center gap-6">
          <div className="flex flex-wrap justify-center gap-2.5 text-xs uppercase tracking-widest text-[#BBCCD7]/80">
            <span className="rounded-full border border-[#D7E2EA]/20 px-4 py-1.5">
              VIT Mumbai · 9.91 CGPA
            </span>
            <span className="rounded-full border border-[#D7E2EA]/20 px-4 py-1.5">
              AI/ML Intern @ Trinetrini Quantum
            </span>
            <span className="rounded-full border border-[#D7E2EA]/20 px-4 py-1.5">
              2× Dept Topper · Hackfest Top 10
            </span>
          </div>

          <ContactButton href="#contact" label="Contact Me" />
        </div>
      </div>
    </section>
  );
}
