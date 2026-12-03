import type { StaticImageData } from "next/image";
import dorentImage from "@/assets/images/dorent.png";
import playPasteImage from "@/assets/images/playpaste.png";
import prepwiseImage from "@/assets/images/prepwise.png";

export type ProjectDecision = { title: string; body: string };
export type ProjectStackGroup = { group: string; items: string[] };

export type Project = {
  slug: string;
  company: string;
  year: string;
  title: string;
  image: StaticImageData;
  imageAlt: string;
  /** <title> tag; the site template adds " | Virender Chauhan" */
  metaTitle: string;
  metaDescription: string;
  summary: string;
  /** Optional note shown above the content, e.g. how the project started */
  note?: string;
  problem: string[];
  approach: string[];
  decisions: ProjectDecision[];
  stack: ProjectStackGroup[];
  outcome: string[];
  nextSteps: string[];
  repoLink: string;
  link?: string;
  keywords: string[];
};

export const projects: Project[] = [
  {
    slug: "do-rent",
    company: "Do Rent",
    year: "2026",
    title: "Rental Property Manager",
    image: dorentImage,
    imageAlt: "Do Rent dashboard showing rental property listings",
    metaTitle: "Do Rent: Rental Property Management App (Next.js, Prisma, MongoDB)",
    metaDescription:
      "How I built Do Rent, a rental property management app with landlord, tenant and admin roles, a six-step listing wizard with drafts, real-time chat over Server-Sent Events, and 35 tests.",
    summary:
      "A full-stack rental platform where landlords list and manage properties and tenants browse, shortlist and message them. Every listing goes through a six-step wizard that saves drafts, and landlords and tenants talk through live in-app chat.",
    problem: [
      "Small landlords in India still manage rentals through WhatsApp groups, phone calls and spreadsheets. Listings are scattered, details go missing, and there is no record of who said what to whom.",
      "A property listing is also more complicated than it looks: location, pricing, room counts, amenities, house rules, photos and availability dates. Put all of that in one long form and most people give up halfway.",
    ],
    approach: [
      "Three roles (tenant, landlord and admin) with credential login through NextAuth v5, passwords hashed with bcrypt, and authorization checked on the server for every action.",
      "A six-step listing wizard. Each step saves to a Zustand draft store, so a landlord can stop and come back later without losing anything.",
      "One Zod schema for the whole listing. Each wizard step validates only its own slice of that schema, so the rules for a field can never differ between the step that collects it and the server action that saves it.",
      "Real-time chat between tenants and landlords using Server-Sent Events from a Next.js route handler, with chat rooms and messages stored in MongoDB.",
      "Photo uploads through ImageKit. Uploads are tagged as temporary until the listing is submitted, so images from abandoned drafts can be cleaned up without touching real data.",
      "A Leaflet map for picking and showing property locations, plus validation for Indian PIN codes, coordinate ranges, minimum area and pricing floors.",
    ],
    decisions: [
      {
        title: "Partial updates that never erase data",
        body: "Prisma treats an explicit null as \"clear this field\". An edit form that sends untouched fields as null would wipe data the landlord never changed. I wrote a filter that strips null, undefined and blank strings but keeps 0 and false, because \"zero halls\" and \"no pets\" are real answers. That function is the reason the project has tests.",
      },
      {
        title: "Prisma on top of MongoDB",
        body: "A listing is naturally a document: nested location, pricing, specs and rules, plus arrays of photos. MongoDB fits that shape, and Prisma gives a generated, fully typed client, so the same listing type flows through the wizard, the Zod schema and the server action with compile-time checks. The trade-off is that Prisma's MongoDB support has no joins.",
      },
      {
        title: "Server-Sent Events instead of WebSockets",
        body: "Chat messages only need to stream from server to client; sending a message is a normal server action. SSE runs over plain HTTP, works with Next.js route handlers, and avoids running a separate WebSocket server.",
      },
    ],
    stack: [
      { group: "Frontend", items: ["Next.js (App Router)", "TypeScript", "Tailwind CSS", "Radix UI", "Leaflet"] },
      { group: "Backend", items: ["Next.js Server Actions", "Route handlers (SSE)", "Prisma ORM", "MongoDB"] },
      { group: "Auth & data", items: ["NextAuth v5", "bcrypt", "Zod", "Zustand", "ImageKit"] },
      { group: "Quality", items: ["Vitest (35 tests)", "GitHub Actions CI"] },
    ],
    outcome: [
      "Landlords can create, save as draft, edit and publish listings with photos and a map location.",
      "Tenants and landlords message each other in real time inside the app.",
      "35 Vitest tests cover the logic most likely to corrupt data silently: the update filter, signup validation and listing validation. CI runs them on every push and pull request.",
    ],
    nextSteps: [
      "Pagination on property listings.",
      "Proper full-text search in place of the generated search field.",
      "Integration and end-to-end tests on top of the current unit tests.",
    ],
    repoLink: "https://github.com/hey-virender/do-rent",
    link: "https://do-rent.vercel.app",
    keywords: ["rental property management app", "Next.js Prisma MongoDB", "Server-Sent Events chat", "multi-step form drafts"],
  },
  {
    slug: "playpaste",
    company: "Playpaste",
    year: "2025",
    title: "Generate YouTube Playlists with AI",
    image: playPasteImage,
    imageAlt: "Playpaste app turning a pasted song list into a YouTube playlist",
    metaTitle: "Playpaste: AI YouTube Playlist Generator (Next.js, Gemini, YouTube API)",
    metaDescription:
      "How I built Playpaste, a Next.js app that turns a pasted song list or a playlist idea into a real YouTube playlist using Gemini, Google sign-in and the YouTube Data API.",
    summary:
      "Paste a list of songs, or describe the playlist you want, and Playpaste creates it on your YouTube account. Gemini turns the text into a clean song list, and the YouTube Data API finds each track and builds the playlist.",
    problem: [
      "Making a YouTube playlist from a list of songs means searching for each track, picking the right video and adding it, one at a time. Twenty songs is twenty searches.",
      "Song lists people copy from chats, notes or websites are messy: numbering, emojis, extra text, duplicates and missing artist names.",
    ],
    approach: [
      "Google sign-in with NextAuth, requesting YouTube access so the app can create playlists on the user's own account.",
      "A server action sends the pasted text to Gemini 2.0 Flash with a strict prompt: return only a JSON array of \"Song - Artist\" strings, with no duplicates or empty entries. The response is cleaned of code fences and parsed before use.",
      "Each song is searched with the YouTube Data API through the googleapis client, and the best match is added to a new playlist.",
      "Access tokens are refreshed automatically against Google's OAuth endpoint, so long sessions don't fail halfway through creating a playlist.",
      "Sitemap, robots.txt and page metadata generated with next-sitemap and the Next.js Metadata API.",
    ],
    decisions: [
      {
        title: "Let the model clean the input, not regex",
        body: "Pasted lists come in too many shapes for a parser to handle reliably. Gemini understands \"1. Kesariya (Arijit) 🔥\" and \"something chill for a rainy evening\" equally well. Constraining it to a JSON array of strings keeps its output easy to check.",
      },
      {
        title: "Work on the user's own YouTube account",
        body: "Creating the playlist through the user's OAuth token means it lives in their library and they can edit it later. It also means the app needs token refresh handling, since Google access tokens expire after an hour.",
      },
    ],
    stack: [
      { group: "Frontend", items: ["Next.js (App Router)", "TypeScript", "Tailwind CSS", "shadcn/ui"] },
      { group: "Backend", items: ["Next.js Server Actions", "Route handlers"] },
      { group: "AI & APIs", items: ["Google Gemini 2.0 Flash", "YouTube Data API v3", "googleapis"] },
      { group: "Auth", items: ["NextAuth", "Google OAuth 2.0"] },
    ],
    outcome: [
      "A pasted list or a short description becomes a YouTube playlist without any manual searching.",
      "Messy input (numbering, emojis, duplicates) is cleaned before any API call is made.",
    ],
    nextSteps: [
      "Let users review and swap the matched videos before the playlist is created.",
      "Handle YouTube API quota limits with batching and clear error messages.",
    ],
    repoLink: "https://github.com/hey-virender/Playpaste",
    keywords: ["AI playlist generator", "YouTube Data API", "Gemini API Next.js", "NextAuth Google OAuth"],
  },
  {
    slug: "prepwise",
    company: "PrepWise",
    year: "2025",
    title: "AI-Powered Interview Preparation",
    image: prepwiseImage,
    imageAlt: "PrepWise mock interview screen with the AI interviewer",
    metaTitle: "PrepWise: AI Voice Mock Interview App (Next.js, Vapi, Gemini, Firebase)",
    metaDescription:
      "PrepWise is a voice-based AI mock interview app built with Next.js, Vapi, Gemini and Firebase. What it does, how it works, and what I added beyond the tutorial it started from.",
    summary:
      "A mock interview app where you talk to an AI interviewer out loud. You choose the role, level and tech stack, Gemini writes the questions, Vapi runs the voice conversation, and you get a scored feedback report at the end.",
    note: "PrepWise started from a tutorial, which I followed to learn voice-AI integration with Vapi and Gemini. The features listed under \"What I added\" are my own work beyond that tutorial. For a project I designed end to end, see Do Rent.",
    problem: [
      "Practising interviews alone has no back-and-forth. Reading a question bank doesn't train you to answer out loud, under a bit of pressure, with follow-up questions.",
      "Feedback is the other gap: without a mentor, you don't find out which answers were weak or why.",
    ],
    approach: [
      "Gemini generates questions for the chosen role, experience level, interview type and tech stack, through the Vercel AI SDK.",
      "Vapi's web SDK runs the live voice interview: speech-to-text, the AI interviewer's replies, and the full transcript.",
      "After the call, Gemini scores the transcript with structured output (generateObject and a Zod schema): a total score, category scores, strengths and areas to improve.",
      "Firebase Authentication for sign-up and sign-in, and Firestore for interviews, transcripts and feedback.",
    ],
    decisions: [
      {
        title: "What I added: interview retakes",
        body: "You can retake an interview, and the new feedback replaces the old record instead of creating a duplicate, so your history shows one result per interview.",
      },
      {
        title: "What I added: IST timestamps",
        body: "Created and updated times are stored in India Standard Time (Asia/Kolkata), so interview history shows the times users actually recognise.",
      },
      {
        title: "What I added: generated interviews on the homepage",
        body: "Interviews generated by other users appear on the homepage, so a new user can start practising right away without setting up their own first.",
      },
    ],
    stack: [
      { group: "Frontend", items: ["Next.js 15", "React 19", "TypeScript", "Tailwind CSS", "shadcn/ui"] },
      { group: "AI & voice", items: ["Google Gemini", "Vercel AI SDK", "Vapi"] },
      { group: "Backend", items: ["Next.js Server Actions", "Route handlers", "Zod"] },
      { group: "Auth & data", items: ["Firebase Authentication", "Firestore"] },
    ],
    outcome: [
      "A working voice mock-interview loop: set up, talk, get scored feedback.",
      "Hands-on experience wiring a voice agent, an LLM and a database together in one Next.js app.",
    ],
    nextSteps: [
      "A coding-round mode with a shared editor.",
      "Progress charts across multiple interviews.",
    ],
    repoLink: "https://github.com/hey-virender/prepwise",
    keywords: ["AI mock interview app", "Vapi voice AI", "Gemini Next.js", "Firebase Firestore"],
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
