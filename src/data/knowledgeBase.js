export const ariefKnowledgeBase = {
  name: "Arief Mochammad Akbar",
  title: "Front-End Developer & AI Engineering Practitioner",
  education: {
    university: "Universitas Pamulang (UNPAM) — Bachelor of Computer Science / Informatics Engineering (S1, 2026—Present)",
    vocational: "SMK Bina Putera Nusantara Tasikmalaya — Sistem Informasi, Jaringan, dan Aplikasi (SIJA, 4-Year Technical Program, 2022—2026)"
  },
  certifications: [
    "Dicoding Academy: Front-End Web Development (Google Authorized Partner)",
    "DevCoach AI: AI Agent Developer Specialization"
  ],
  skills: {
    frontend: ["React.js", "Vue.js", "JavaScript (ES6+)", "TypeScript", "Tailwind CSS", "HTML5/CSS3", "Vite", "Webpack"],
    ai: ["Python", "Pandas", "Scikit-Learn", "LangChain", "Gemini API", "Prompt Engineering"],
    backend: ["PHP", "Laravel", "MySQL", "Node.js", "Socket.io", "Git / GitHub Workflows", "Linux & Networking"]
  },
  contact: {
    email: "ariefakbar2006@gmail.com",
    github: "https://github.com/kaiiooo23",
    linkedin: "https://www.linkedin.com/in/arief-akbar/"
  }
};

export function getLocalAiFallback(query) {
  const q = query.toLowerCase();

  if (q.includes("summarize") || q.includes("who") || q.includes("profile") || q.includes("about") || q.includes("latar")) {
    return "Arief Mochammad Akbar is a Front-End Developer and AI Engineering Practitioner. He completed a 4-year vocational program in SIJA at SMK Bina Putera Nusantara Tasikmalaya and is currently an undergraduate student in Informatics Engineering at Universitas Pamulang. He specializes in React, Vue, Tailwind CSS, and AI tool integration.";
  }

  if (q.includes("stack") || q.includes("skill") || q.includes("tech") || q.includes("bahasa") || q.includes("keahlian")) {
    return "Arief's core technical arsenal includes:\n• Front-End: React.js, Vue.js, JavaScript (ES6+), TypeScript, Tailwind CSS, HTML5/CSS3\n• AI & ML: Python, Scikit-Learn, Pandas, LangChain, Gemini API\n• Backend & Tools: PHP/Laravel, Node.js, Socket.io, MySQL, Git, Linux CLI.";
  }

  if (q.includes("project") || q.includes("projek") || q.includes("karya") || q.includes("portfolio")) {
    return "Key projects built by Arief:\n1. Maison Velouré — Luxury React & Tailwind e-commerce boutique.\n2. Tech Care Platform — Real-time PC repair portal with Vue & Socket.io.\n3. Weather Dashboard — Atmospheric analytics with Vue & Chart.js.\n4. Real Estate Regression — Housing valuation ML pipeline in Python.";
  }

  if (q.includes("education") || q.includes("pendidikan") || q.includes("kuliah") || q.includes("sekolah") || q.includes("unpam")) {
    return "Education Details:\n• Universitas Pamulang (UNPAM): S1 Teknik Informatika (2026—Present)\n• SMK Bina Putera Nusantara Tasikmalaya: SIJA (Sistem Informasi, Jaringan, dan Aplikasi — 4-year vocational curriculum, 2022—2026).";
  }

  if (q.includes("contact") || q.includes("email") || q.includes("hubungi") || q.includes("hire") || q.includes("kerja")) {
    return "You can reach Arief directly:\n• Email: ariefakbar2006@gmail.com\n• GitHub: github.com/kaiiooo23\n• LinkedIn: linkedin.com/in/arief-akbar/\nOr submit a message via the contact form on this site!";
  }

  if (q.includes("thankyou") || q.includes("thanks") || q.includes("thank") || q.includes("terima kasih") || q.includes("makasii") || q.includes("makasih")) {
    return "You are welcome to reach out!";
  }

  return "Arief Mochammad Akbar is an Informatics Engineering student at Universitas Pamulang with a 4-year vocational SIJA background. He builds responsive front-end applications with React, Vue, and Tailwind, and explores autonomous AI integrations.";
}

export async function callGeminiAPI(userQuery, apiKey) {
  const systemPrompt = "You are Arief Mochammad Akbar's personal portfolio AI assistant. Answer concisely, professionally, and accurately about Arief's education at Pamulang University, SIJA vocational degree, React/Vue/Tailwind/Python skills, and projects.";
  const cleanKey = apiKey.trim();
  const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${cleanKey}`;

  const payload = {
    contents: [
      {
        role: "user",
        parts: [{ text: userQuery }]
      }
    ],
    systemInstruction: {
      parts: [{ text: systemPrompt }]
    }
  };

  try {
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });

    const data = await response.json();

    if (data.error) {
      console.error("Gemini API Error:", data.error);
      return `Google API Error: ${data.error.message || "Invalid API response"}`;
    }

    const candidateText = data.candidates?.[0]?.content?.parts?.[0]?.text;
    if (candidateText) {
      return candidateText;
    }

    return "Gemini did not return any text. Please try asking again.";
  } catch (err) {
    console.error("Fetch Error:", err);
    throw err;
  }
}
