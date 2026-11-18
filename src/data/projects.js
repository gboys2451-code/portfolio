export const projectsData = [
  {
    id: "maison",
    title: "Maison Velouré Boutique",
    subtitle: "Modern Luxury E-Commerce Platform",
    category: "web",
    categoryLabel: "Luxury E-Commerce",
    subheading: "React / Tailwind",
    image: "/assets/img/projek0.png",
    description: "High-end fashion e-commerce platform delivering an elevated shopping experience with real-time catalog filtering, interactive cart state, and streamlined checkout UI.",
    tech: ["React.js", "Tailwind CSS", "JavaScript (ES6+)", "HTML5"],
    overview: "Maison Velouré is a modern e-commerce fashion boutique platform engineered to deliver an elevated shopping experience. Engineered with mobile-first responsiveness, it features instant dynamic catalog filtering, reactive shopping cart persistence via localStorage, and a frictionless multi-step checkout workflow.",
    highlights: [
      "Constructed modular reactive components with clean separation of concerns.",
      "Implemented instant client-side catalog filtering and live search without UI latency.",
      "Integrated persistent local state management for shopping cart sessions.",
      "Optimized images and CSS layout to ensure minimal Cumulative Layout Shift (CLS)."
    ],
    demoUrl: "https://maisonveloure-rahr-1mbkh8ucn-ulzzang23s-projects.vercel.app/",
    githubUrl: "https://github.com/kaiiooo23/maisonveloure"
  },
  {
    id: "techcare",
    title: "Tech Care Repair Portal",
    subtitle: "Real-Time Hardware Service Tracking System",
    category: "web",
    categoryLabel: "Service Platform",
    subheading: "Vue.js / Socket.io",
    image: "/assets/img/projek4.png",
    description: "Enterprise portal for computer hardware repair centers. Bridges technicians and clients with real-time ticket tracking, live socket chat, and transparent invoice estimates.",
    tech: ["Vue.js", "Vuex", "Socket.io", "Node.js", "Tailwind CSS"],
    overview: "Tech Care is a comprehensive web service portal engineered for computer hardware repair facilities. It bridges communication between certified technicians and customers through live WebSocket diagnostic updates, consultation chat, and transparent invoice estimators.",
    highlights: [
      "Engineered bidirectional real-time communication pipeline utilizing Socket.io.",
      "Architected centralized state management with Vuex to handle multi-step repair workflows.",
      "Built interactive service scheduling calendar and hardware diagnostic estimators.",
      "Developed responsive technician administrative dashboards with status badge tracking."
    ],
    demoUrl: "https://techcare-re80gdxk8-ulzzang23s-projects.vercel.app/",
    githubUrl: "https://github.com/kaiiooo23"
  },
  {
    id: "weather",
    title: "Weather & Atmospheric Hub",
    subtitle: "Interactive Real-Time Meteorological Dashboard",
    category: "web",
    categoryLabel: "Climate Analytics",
    subheading: "Vue.js / Chart.js",
    image: "/assets/img/projek3.png",
    description: "Real-time atmospheric analytics web app featuring accurate meteorological forecasting, interactive temperature charts, geolocation search, and humidity metrics.",
    tech: ["Vue.js", "Chart.js", "OpenWeather REST API", "Tailwind CSS"],
    overview: "An intuitive real-time weather analytics application featuring global meteorological forecasting, interactive temperature trend charts via Chart.js, atmospheric humidity & wind metrics, and automatic browser geolocation lookup.",
    highlights: [
      "Asynchronous REST API consumption with graceful error boundaries and loading states.",
      "Dynamic canvas rendering using Chart.js to visualize 7-day temperature trends.",
      "HTML5 Geolocation API integration with automatic coordinates fallback.",
      "Fluid responsive grid layout adapting cleanly across desktop and mobile displays."
    ],
    demoUrl: "https://ulzzang23.github.io/weatherdashboard/",
    githubUrl: "https://github.com/ulzzang23/weatherdashboard"
  },
  {
    id: "realestate",
    title: "Real Estate Housing Price Regression",
    subtitle: "Supervised Machine Learning Valuation Pipeline",
    category: "ai",
    categoryLabel: "Machine Learning",
    subheading: "Python / Pandas",
    image: null,
    description: "Predictive regression pipeline estimating property market valuations based on geographic indicators, building dimensions, and socioeconomic variables.",
    tech: ["Python", "Scikit-Learn", "Pandas", "NumPy", "Jupyter"],
    overview: "A supervised machine learning regression pipeline built to predict residential real estate market values based on historical property features, spatial variables, structural square footage, and local economic indicators.",
    highlights: [
      "Conducted comprehensive Exploratory Data Analysis (EDA) and feature correlation matrix.",
      "Engineered feature scaling and categorical variable encoding pipelines.",
      "Trained and cross-validated Linear, Ridge, and Random Forest regression models.",
      "Evaluated predictive performance using Root Mean Squared Error (RMSE) and R-squared metrics."
    ],
    demoUrl: null,
    githubUrl: "https://github.com/kaiiooo23/realestateprice"
  }
];
