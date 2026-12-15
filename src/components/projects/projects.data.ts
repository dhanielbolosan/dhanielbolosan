import {
  siCapacitor,
  siCesium,
  siClaude,
  siDocker,
  siDrizzle,
  siEthereum,
  siFastapi,
  siFfmpeg,
  siFirebase,
  siGooglecloud,
  siHtml5,
  siIpfs,
  siJupyter,
  siLangchain,
  siNeon,
  siNextdotjs,
  siOllama,
  siOpenzeppelin,
  siPython,
  siReact,
  siSolidity,
  siTailwindcss,
  siTypescript,
  siVercel,
  siWagmi,
  type SimpleIcon,
} from "simple-icons";

export type StackIcon = Pick<SimpleIcon, "title" | "slug" | "path"> & {
  viewBox?: string;
};

const chatgptIcon: StackIcon = {
  title: "ChatGPT",
  slug: "chatgpt",
  viewBox: "1.68 1.68 16.65 16.65",
  path: "M11.248 18.25q-.825 0-1.568-.314a4.3 4.3 0 0 1-1.32-.874 4 4 0 0 1-1.304.214 4 4 0 0 1-2.046-.544 4.27 4.27 0 0 1-1.518-1.485 4 4 0 0 1-.56-2.095q0-.48.131-1.04A4.4 4.4 0 0 1 2.04 10.71a4.07 4.07 0 0 1 .017-3.4 4.2 4.2 0 0 1 1.056-1.418 3.8 3.8 0 0 1 1.6-.842 3.9 3.9 0 0 1 .76-1.683q.593-.759 1.451-1.188a4.04 4.04 0 0 1 1.832-.429q.825 0 1.567.313.742.314 1.32.875a4 4 0 0 1 1.304-.215q1.106 0 2.046.545a4.14 4.14 0 0 1 1.501 1.485q.578.941.578 2.095 0 .48-.132 1.04.66.61 1.023 1.419.363.792.363 1.666 0 .892-.38 1.717a4.3 4.3 0 0 1-1.072 1.435 3.8 3.8 0 0 1-1.584.825 3.8 3.8 0 0 1-.775 1.683 4.06 4.06 0 0 1-1.436 1.188 4.04 4.04 0 0 1-1.832.429m-4.076-2.062q.825 0 1.435-.347l3.103-1.782a.36.36 0 0 0 .164-.313v-1.42L7.881 14.62a.67.67 0 0 1-.726 0l-3.118-1.798a.5.5 0 0 1-.017.115v.198q0 .841.396 1.551.413.693 1.139 1.089a3.2 3.2 0 0 0 1.617.412m.165-2.69a.4.4 0 0 0 .181.05q.083 0 .165-.05l1.238-.71-3.977-2.31a.7.7 0 0 1-.363-.643v-3.58q-.825.362-1.32 1.122a2.9 2.9 0 0 0-.495 1.65q0 .809.413 1.55.412.743 1.072 1.123zm3.91 3.663q.875 0 1.585-.396a2.96 2.96 0 0 0 1.534-2.64v-3.564a.32.32 0 0 0-.165-.297l-1.254-.726v4.604a.7.7 0 0 1-.363.643l-3.119 1.799a3 3 0 0 0 1.783.577m.627-6.039V8.878L10.01 7.822 8.129 8.878v2.244l1.881 1.056zM7.057 5.859a.7.7 0 0 1 .363-.644l3.119-1.798a3 3 0 0 0-1.782-.578q-.874 0-1.584.396A2.96 2.96 0 0 0 6.05 4.324a3.07 3.07 0 0 0-.396 1.551v3.547q0 .199.165.314l1.237.726zm8.383 7.887q.825-.364 1.303-1.123.495-.758.495-1.65a3.15 3.15 0 0 0-.412-1.55q-.413-.743-1.073-1.123l-3.086-1.782q-.099-.065-.181-.049a.3.3 0 0 0-.165.05l-1.238.692 3.993 2.327a.6.6 0 0 1 .264.264.64.64 0 0 1 .1.363zm-3.317-8.382a.63.63 0 0 1 .726 0l3.135 1.831v-.297q0-.792-.396-1.501a2.86 2.86 0 0 0-1.105-1.155q-.71-.43-1.65-.43-.825 0-1.436.347L8.294 5.941a.36.36 0 0 0-.165.314v1.418z",
};

const hyperframesIcon: StackIcon = {
  title: "HyperFrames",
  slug: "hyperframes",
  viewBox: "7.25 6.38 87.00 87.00",
  path: "M10.1851 57.8021L33.1145 73.8313C36.2202 75.9978 41.5173 73.5433 42.4816 69.4984L51.7611 30.4271C52.7253 26.3822 48.5802 23.9277 44.4602 26.0942L13.917 42.1235C6.96677 45.7676 4.97564 54.1579 10.1851 57.8021Z M87.5129 57.5141L56.9696 73.5433C52.8371 75.7098 48.7046 73.2553 49.6688 69.2104L58.9483 30.1391C59.9125 26.0942 65.2097 23.6397 68.3154 25.8062L91.2447 41.8354C96.4668 45.4796 94.4631 53.8699 87.5129 57.5141Z",
};

export const apifyIcon: StackIcon = {
  title: "Apify",
  slug: "apify",
  viewBox: "0 0 128 128",
  path: "M1.94 0A1.94 1.94 0 0 0 0 1.94v80.47c0 1.928 2.507 2.675 3.562 1.063L56.218 3c.844-1.289-.082-3-1.623-3Zm71.465 0c-1.541 0-2.467 1.711-1.624 3.002l52.657 80.47c1.055 1.613 3.562.866 3.562-1.062V1.94A1.94 1.94 0 0 0 126.06 0Zm-8.922 63.855a1.93 1.93 0 0 0-1.384.573L3.28 124.695C2.067 125.919 2.933 128 4.657 128h118.736c1.717 0 2.585-2.067 1.386-3.295L65.86 64.44a1.93 1.93 0 0 0-1.378-.584z",
};

export type Project = {
  id: string;
  name: string;
  type: string;
  dates: string;
  year: string;
  description: string;
  stack: StackIcon[];
  photos: string[];
  thumbnail: string;
};

export const projects: Project[] = [
  {
    id: "sentinel",
    name: "SENTINEL Mobile",
    type: "Internship",
    dates: "Jun 2026 - Jul 2026",
    year: "2026",
    description:
      "Geospatial intelligence dashboard visualizing live data on a 3D globe and real-time feeds, featuring missile launch detection, 5G mesh network, and drone swarm simulations.",
    stack: [
      siReact,
      siFastapi,
      siCesium,
      siNextdotjs,
      siCapacitor,
      siTypescript,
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
    id: "kopechain",
    name: "KopeChain",
    type: "Internship",
    dates: "Jan 2026 - May 2026",
    year: "2026",
    description:
      "Decentralized supply chain tracker on Base Sepolia Testnet to verify the origin of local Hawaiian coffee, with QR codes, 3D mapping, and NFT minting.",
    stack: [
      siSolidity,
      siEthereum,
      siNextdotjs,
      siIpfs,
      siOpenzeppelin,
      siWagmi,
    ],
    photos: [
      "/projects/kopechain/kopechain1.webp",
      "/projects/kopechain/kopechain2.webp",
      "/projects/kopechain/kopechain3.webp",
    ],
    thumbnail: "/projects/kopechain/thumbnail.webp",
  },
  {
    id: "kumu",
    name: "Kumu",
    type: "Personal",
    dates: "Sep 2026",
    year: "2026",
    description:
      "Human-in-the-loop AI agent skill that researches a topic, writes a script, and renders a narrated infographic video with captions, music, sound effects, and graphics.",
    stack: [
      siClaude,
      chatgptIcon,
      hyperframesIcon,
      siFfmpeg,
      siHtml5,
      siPython,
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
    id: "venom",
    name: "VENOM-RAG",
    type: "Research",
    dates: "Jan 2026 - May 2026",
    year: "2026",
    description:
      "Security research demonstrating adversarial data poisoning and retrieval manipulation in RAG pipelines through vector manipulation and PDF text poisoning.",
    stack: [siPython, siLangchain, siOllama, siJupyter, siFastapi, siDocker],
    photos: [
      "/projects/venom-rag/venomrag1.webp",
      "/projects/venom-rag/venomrag2.webp",
    ],
    thumbnail: "/projects/venom-rag/thumbnail.webp",
  },
  {
    id: "legis",
    name: "UH Legislative Platform",
    type: "Internship",
    dates: "Aug 2025 - Dec 2025",
    year: "2025",
    description:
      "Backend service powering AI bill summarization and automated notifications for UH staff and officials, helping track legislation that affects the university.",
    stack: [
      siGooglecloud,
      siDocker,
      apifyIcon,
      siPython,
      siFastapi,
      siFirebase,
    ],
    photos: [
      "/projects/legislative-cloud-platform/uhgro1.webp",
      "/projects/legislative-cloud-platform/uhgro2.webp",
    ],
    thumbnail: "/projects/legislative-cloud-platform/thumbnail.webp",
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
      siNextdotjs,
      siVercel,
      siNeon,
      siDrizzle,
      siTypescript,
      siTailwindcss,
    ],
    photos: [
      "/projects/pathfinity/pathfinity1.webp",
      "/projects/pathfinity/pathfinity2.webp",
      "/projects/pathfinity/pathfinity3.webp",
    ],
    thumbnail: "/projects/pathfinity/thumbnail.webp",
  },
];
