import { motion } from "framer-motion";
import ProjectCard from "./ProjectCard";

// Import generated project images
import analyticsImg from "@assets/generated_images/Analytics_Dashboard_Interface_18a27294.png";
import fitnessImg from "@assets/generated_images/Fitness_Tracking_App_17131d45.png";
import socialImg from "@assets/generated_images/Social_Media_Platform_9e630493.png";
import cryptoImg from "@assets/generated_images/Crypto_Trading_Platform_3a215bd1.png";
import learningImg from "@assets/generated_images/Learning_Platform_7927c572.png";
import chatImg from "@assets/generated_images/Chat_Application_280a16da.png";
import kanbanImg from "@assets/generated_images/Kanban_Board_Tool_44228d46.png";
import weatherImg from "@assets/generated_images/Weather_Forecast_App_1d1aebcf.png";
import foodImg from "@assets/generated_images/Food_Delivery_App_91411e09.png";
import musicImg from "@assets/generated_images/Music_Streaming_Platform_fdd21a18.png";
import travelImg from "@assets/generated_images/Travel_Booking_Platform_f3e3435e.png";
import codeEditorImg from "@assets/generated_images/Code_Editor_IDE_57c2d9ca.png";
import smartHomeImg from "@assets/generated_images/Smart_Home_App_fce26a3a.png";
import portfolioImg from "@assets/generated_images/Portfolio_Website_7b6173bf.png";
import calendarImg from "@assets/generated_images/Calendar_Scheduler_43b49983.png";
import budgetImg from "@assets/generated_images/Budget_Tracker_App_c9183f2d.png";
import recipeImg from "@assets/generated_images/Recipe_Cooking_App_113b9245.png";
import meditationImg from "@assets/generated_images/Meditation_App_0b67d890.png";
import inventoryImg from "@assets/generated_images/Inventory_Management_System_bd31a347.png";
import videoConfImg from "@assets/generated_images/Video_Conference_Platform_140e0a2c.png";
import notesImg from "@assets/generated_images/Note_Taking_App_02d0294e.png";
import gamingImg from "@assets/generated_images/Gaming_Tournament_Platform_7bb13538.png";

const projects = [
  {
    title: "DevTrack",
    description: "A comprehensive project management application with real-time collaboration features, task tracking, and team analytics.",
    stack: ["React", "Node.js", "MongoDB"],
    gradient: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    image: null,
  },
  {
    title: "Shoply",
    description: "Modern e-commerce platform with secure payment processing, inventory management, and personalized shopping experience.",
    stack: ["Next.js", "Stripe", "Tailwind"],
    gradient: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
    image: null,
  },
  {
    title: "AI Resume Builder",
    description: "Intelligent resume creation tool powered by AI, offering smart suggestions and professional templates for job seekers.",
    stack: ["OpenAI API", "Flask", "TypeScript"],
    gradient: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
    image: null,
  },
  {
    title: "DataViz Pro",
    description: "Advanced analytics dashboard with interactive charts, real-time data visualization, and comprehensive business intelligence tools.",
    stack: ["React", "D3.js", "PostgreSQL"],
    gradient: null,
    image: analyticsImg,
  },
  {
    title: "FitTrack",
    description: "Comprehensive fitness tracking app with workout plans, progress monitoring, and personalized health insights.",
    stack: ["React Native", "Firebase", "Redux"],
    gradient: null,
    image: fitnessImg,
  },
  {
    title: "ConnectHub",
    description: "Social networking platform with real-time messaging, content sharing, and community-driven features.",
    stack: ["Vue.js", "Socket.io", "Redis"],
    gradient: null,
    image: socialImg,
  },
  {
    title: "CryptoFlow",
    description: "Cryptocurrency trading platform with advanced charting tools, portfolio management, and real-time market data.",
    stack: ["Angular", "WebSocket", "Binance API"],
    gradient: null,
    image: cryptoImg,
  },
  {
    title: "EduLearn",
    description: "Interactive online learning platform with video courses, quizzes, certificates, and progress tracking.",
    stack: ["Next.js", "Prisma", "AWS S3"],
    gradient: null,
    image: learningImg,
  },
  {
    title: "ChatWave",
    description: "Real-time messaging application with end-to-end encryption, file sharing, and group chat capabilities.",
    stack: ["React", "WebRTC", "Node.js"],
    gradient: null,
    image: chatImg,
  },
  {
    title: "TaskBoard",
    description: "Kanban-style task management tool with drag-and-drop interface, team collaboration, and workflow automation.",
    stack: ["Svelte", "Express", "SQLite"],
    gradient: null,
    image: kanbanImg,
  },
  {
    title: "WeatherNow",
    description: "Weather forecasting application with detailed meteorological data, alerts, and location-based predictions.",
    stack: ["React", "OpenWeather API", "Mapbox"],
    gradient: null,
    image: weatherImg,
  },
  {
    title: "QuickEats",
    description: "Food delivery platform connecting restaurants and customers with real-time order tracking and payment integration.",
    stack: ["React Native", "Stripe", "Google Maps"],
    gradient: null,
    image: foodImg,
  },
  {
    title: "SoundStream",
    description: "Music streaming service with personalized playlists, offline mode, and artist discovery features.",
    stack: ["Vue.js", "Spotify API", "Web Audio"],
    gradient: null,
    image: musicImg,
  },
  {
    title: "TravelWise",
    description: "Comprehensive travel booking platform for flights, hotels, and activities with itinerary planning tools.",
    stack: ["Next.js", "Amadeus API", "Tailwind"],
    gradient: null,
    image: travelImg,
  },
  {
    title: "CodeForge",
    description: "Collaborative code editor with syntax highlighting, live collaboration, and integrated version control.",
    stack: ["Monaco Editor", "WebSocket", "Git"],
    gradient: null,
    image: codeEditorImg,
  },
  {
    title: "SmartNest",
    description: "IoT home automation system for controlling smart devices, energy monitoring, and security management.",
    stack: ["React", "MQTT", "Raspberry Pi"],
    gradient: null,
    image: smartHomeImg,
  },
  {
    title: "ShowCase",
    description: "Creative portfolio builder for designers and artists with customizable templates and gallery features.",
    stack: ["Gatsby", "GraphQL", "Contentful"],
    gradient: null,
    image: portfolioImg,
  },
  {
    title: "TimePlanner",
    description: "Smart calendar and scheduling app with AI-powered meeting suggestions and team availability tracking.",
    stack: ["React", "Google Calendar", "ML"],
    gradient: null,
    image: calendarImg,
  },
  {
    title: "FinanceFlow",
    description: "Personal finance manager with expense tracking, budgeting tools, and investment portfolio analysis.",
    stack: ["Angular", "Plaid API", "Chart.js"],
    gradient: null,
    image: budgetImg,
  },
  {
    title: "RecipeBox",
    description: "Digital cookbook with recipe management, meal planning, shopping lists, and cooking timers.",
    stack: ["React", "Spoonacular API", "PWA"],
    gradient: null,
    image: recipeImg,
  },
  {
    title: "MindfulMoments",
    description: "Meditation and mindfulness app with guided sessions, breathing exercises, and wellness tracking.",
    stack: ["React Native", "Audio API", "HealthKit"],
    gradient: null,
    image: meditationImg,
  },
  {
    title: "StockMaster",
    description: "Inventory management system for warehouses with barcode scanning, supply chain tracking, and analytics.",
    stack: ["Vue.js", "Django", "PostgreSQL"],
    gradient: null,
    image: inventoryImg,
  },
  {
    title: "MeetSpace",
    description: "Video conferencing platform with screen sharing, breakout rooms, and recording capabilities.",
    stack: ["React", "WebRTC", "Jitsi"],
    gradient: null,
    image: videoConfImg,
  },
  {
    title: "NoteVault",
    description: "Feature-rich note-taking app with markdown support, tags, search, and cloud synchronization.",
    stack: ["Electron", "IndexedDB", "Markdown"],
    gradient: null,
    image: notesImg,
  },
  {
    title: "GameArena",
    description: "Esports tournament platform with leaderboards, match scheduling, and live score tracking.",
    stack: ["React", "Socket.io", "Steam API"],
    gradient: null,
    image: gamingImg,
  },
];

export default function Work() {
  return (
    <section id="work" className="py-24 md:py-32 px-6 md:px-8">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <h2
            className="text-4xl md:text-5xl font-display font-bold mb-4 text-foreground"
            data-testid="text-work-heading"
          >
            Selected Work
          </h2>
          <div className="h-1 w-20 bg-primary mx-auto rounded-full" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <ProjectCard key={index} {...project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
