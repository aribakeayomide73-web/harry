import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import portraitImage from "@assets/ayomide_1762534036968.jpeg";

export default function Hero() {
  const scrollToWork = () => {
    const element = document.getElementById("work");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="about"
      className="min-h-screen flex items-center justify-center px-6 md:px-8 pt-16"
    >
      <div className="max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8"
        >
          <div className="relative inline-block mb-8">
            <div className="w-32 h-32 md:w-48 md:h-48 rounded-full overflow-hidden ring-4 ring-primary/50 mx-auto">
              <img
                src={portraitImage}
                alt="Harry"
                className="w-full h-full object-cover"
                data-testid="img-portrait"
              />
            </div>
            <div className="absolute inset-0 rounded-full shadow-[0_0_40px_rgba(0,212,255,0.3)]" />
          </div>

          <h1
            className="text-5xl md:text-7xl font-display font-bold mb-4 text-foreground"
            style={{
              textShadow: "0 0 40px rgba(0, 212, 255, 0.3)",
            }}
            data-testid="text-name"
          >
            Harry
          </h1>

          <p
            className="text-2xl md:text-3xl font-display font-semibold text-primary mb-6"
            data-testid="text-title"
          >
            Full Stack Developer
          </p>

          <p
            className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed"
            data-testid="text-tagline"
          >
            Building scalable web apps with clean code and thoughtful design.
          </p>

          <p
            className="text-base md:text-lg text-foreground/90 max-w-2xl mx-auto leading-relaxed"
            data-testid="text-bio"
          >
            I'm a passionate developer who loves crafting elegant solutions to complex problems. 
            With expertise in modern web technologies and a keen eye for user experience, 
            I transform ideas into powerful, maintainable applications that users love.
          </p>
        </motion.div>

        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.6 }}
          onClick={scrollToWork}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 text-primary hover:text-primary/80 transition-colors animate-bounce"
          data-testid="button-scroll-indicator"
        >
          <ChevronDown className="h-8 w-8" />
        </motion.button>
      </div>
    </section>
  );
}
