export type Project = {
  id: string;
  name: string;
  type: string;
  dates: string;
  year: string;
  description: string;
  stack: string[];
  photos: string[];
  thumbnail: string;
};

export const projects: Project[] = [
  {
    id: "sentinel",
    name: "SENTINEL Mobile App",
    type: "Internship",
    dates: "Jun 2026 - Jul 2026",
    year: "2026",
    description:
      "Geospatial intelligence dashboard visualizing live data on a 3D globe and real-time feeds, featuring missile launch detection, 5G mesh network, and drone swarm simulations.",
    stack: [
      "TypeScript",
      "Capacitor",
      "FastAPI",
      "React",
      "Cesium",
      "TanStack Query",
    ],
    photos: [
      "/projects/sentinel/sentinel1.webp",
      "/projects/sentinel/sentinel2.webp",
      "/projects/sentinel/sentinel3.webp",
      "/projects/sentinel/sentinel4.webp",
    ],
    thumbnail: "/projects/sentinel/thumbnail.webp",
  },
  {
    id: "kumu",
    name: "Kumu",
    type: "Personal",
    dates: "Sep 2026",
    year: "2026",
    description:
      "Human-in-the-loop Claude Code skill that researches a topic, writes a script, and renders a narrated infographic video with captions, music, sound effects, and graphics.",
    stack: [
      "HTML/CSS",
      "HyperFrames",
      "Kokoro TTS",
      "Claude Code",
      "FFmpeg",
      "whisper.cpp",
    ],
    photos: [
      "/projects/kumu/kumu1.webp",
      "/projects/kumu/kumu2.webp",
      "/projects/kumu/kumu3.webp",
      "/projects/kumu/kumu4.webp",
      "/projects/kumu/kumu5.webp",
    ],
    thumbnail: "/projects/kumu/thumbnail.webp",
  },
  {
    id: "kopechain",
    name: "KopeChain",
    type: "Internship",
    dates: "Jan 2026 - May 2026",
    year: "2026",
    description:
      "Decentralized supply chain tracker on Base Sepolia Testnet to verify the origin of local Hawaiian coffee, with QR codes, 3D mapping, and NFT minting.",
    stack: [
      "Solidity",
      "Scaffold-ETH 2",
      "Next.js",
      "Hardhat",
      "DaisyUI",
      "Pinata",
    ],
    photos: [
      "/projects/kopechain/kopechain1.webp",
      "/projects/kopechain/kopechain2.webp",
      "/projects/kopechain/kopechain3.webp",
    ],
    thumbnail: "/projects/kopechain/thumbnail.webp",
  },
  {
    id: "legis",
    name: "Legislative Cloud Platform",
    type: "Internship",
    dates: "Aug 2025 - Dec 2025",
    year: "2025",
    description:
      "Backend service powering AI bill summarization and automated notifications for UH staff and officials, helping track legislation that affects the university.",
    stack: ["Python", "FastAPI", "Google Cloud", "Docker", "Apify", "SMTP"],
    photos: [
      "/projects/legislative-cloud-platform/uhgro1.webp",
      "/projects/legislative-cloud-platform/uhgro2.webp",
    ],
    thumbnail: "/projects/legislative-cloud-platform/thumbnail.webp",
  },
  {
    id: "venom",
    name: "VENOM-RAG",
    type: "Research",
    dates: "Jan 2026 - May 2026",
    year: "2026",
    description:
      "Security research demonstrating adversarial data poisoning and retrieval manipulation in RAG pipelines through vector manipulation and PDF text poisoning.",
    stack: ["Python", "FastAPI", "LangChain", "FAISS", "Ollama", "Jupyter"],
    photos: [
      "/projects/venom-rag/venomrag1.webp",
      "/projects/venom-rag/venomrag2.webp",
    ],
    thumbnail: "/projects/venom-rag/thumbnail.webp",
  },
  {
    id: "pathfinity",
    name: "Pathfinity",
    type: "Hackathon",
    dates: "Oct 2025 - Nov 2025",
    year: "2025",
    description:
      "Full-stack platform for exploring university courses with natural language search, text-to-speech accessibility, and AI-suggested career paths.",
    stack: [
      "TypeScript",
      "Next.js",
      "Drizzle ORM",
      "Shadcn UI",
      "OpenAI",
      "Neon Postgres",
    ],
    photos: [
      "/projects/pathfinity/pathfinity1.webp",
      "/projects/pathfinity/pathfinity2.webp",
      "/projects/pathfinity/pathfinity3.webp",
    ],
    thumbnail: "/projects/pathfinity/thumbnail.webp",
  },
];
