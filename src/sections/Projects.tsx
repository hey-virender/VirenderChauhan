import prepwiseImage from "@/assets/images/prepwise.png";
import playPasteImage from "@/assets/images/playpaste.png";
import dorentImage from "@/assets/images/dorent.png";
import Image from "next/image";
import CheckCircleIcon from "@/assets/icons/check-circle.svg";
import ArrowUpRight from "@/assets/icons/arrow-up-right.svg";
import Link from "next/link";
import SectionHeader from "@/components/SectionHeader";
import Card from "@/components/Card";
const portfolioProjects = [
  {
    company: "Do Rent",
    year: "2026",
    title: "Rental Property Manager",
    results: [
      {
        title:
          "Problem: no single place for landlords and tenants to list, browse, and manage rentals with proper role-based access.",
      },
      {
        title:
          "Approach: role-based auth for landlord/tenant/admin, real-time messaging via Server-Sent Events, MongoDB + Prisma backend.",
      },
      {
        title:
          "Outcome: free property listings, live in-app messaging, and type-safe REST APIs validated with Zod.",
      },
    ],
    slug: "do-rent",
    repoLink: "https://github.com/hey-virender/do-rent",
    link: "https://do-rent.vercel.app",
    image: dorentImage,
  },
  {
    company: "Playpaste",
    year: "2025",
    title: "Generate YT playlist with ease of AI",
    results: [
      {
        title:
          "Problem: turning a pasted list of song titles into a YouTube playlist means searching and adding every track by hand.",
      },
      {
        title:
          "Approach: Gemini parses the pasted list into structured song queries, then the YouTube API builds the playlist.",
      },
      {
        title: "Outcome: paste a list, get a playlist — no manual searching.",
      },
    ],
    slug: "playpaste",
    repoLink: "https://github.com/hey-virender/Playpaste",
    link: "",
    image: playPasteImage,
  },

  {
    company: "PrepWise",
    year: "2025",
    title: "AI-Powered Interview Preparation",
    results: [
      {
        title:
          "Problem: solo interview practice has no real back-and-forth and no immediate feedback.",
      },
      {
        title:
          "Approach: learned voice-AI integration by extending a Vapi + Gemini tutorial with retake support, IST timestamp handling, and in-place feedback updates.",
      },
      {
        title:
          "Outcome: a voice-based mock interview platform with live AI conversation and instant, structured feedback.",
      },
    ],
    slug: "prepwise",
    repoLink: "https://github.com/hey-virender/prepwise",
    link: "",
    image: prepwiseImage,
  },
];

export const ProjectsSection = () => {
  return (
    <section className="pb-16 lg:py-24 " id="projects">
      <div className="container">
        <SectionHeader
          eyebrow="Portfolio"
          title="My projects"
          description="A selection of things I have designed and built"
        />

        <div className="flex flex-col mt-10 gap-20 md:mt-20 ">
          {portfolioProjects.map((project, index) => (
            <Card
              className="px-8 pt-8 pb-0 md:pt-12 md:px-10 lg:px-20 lg:pt-16 sticky"
              style={{
                top: `calc(64px + ${index * 5}px)`,
              }}
              key={project.title}
            >
              <div className="lg:grid lg:grid-cols-2 lg:gap-16">
                <div className="lg:pb-16">
                  <div className="bg-gradient-to-r from-emerald-300 to-sky-400 inline-flex gap-2 font-bold uppercase tracking-widest text-sm text-transparent bg-clip-text">
                    <span>{project.company}</span>
                    <span>&bull;</span>
                    <span>{project.year}</span>
                  </div>

                  <h3 className="font-serif text-2xl mt-2 md:mt-5 md:text-4xl">
                    <Link href={`/projects/${project.slug}`} className="hover:text-emerald-300 transition">
                      {project.title}
                    </Link>
                  </h3>
                  <hr className="border-t-2 border-white/5 mt-4 md:mt-5" />
                  <ul className="flex flex-col gap-4 mt-4 md:mt-5">
                    {project.results.map((result) => (
                      <li
                        key={result.title}
                        className="flex gap-2 text-sm md:text-base text-white/50"
                      >
                        <CheckCircleIcon className="size-5 md:size-6" />
                        <span>{result.title}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-x-4">
                    <Link target="_blank" rel="noopener noreferrer" href={project.repoLink}>
                      <button className="bg-white text-gray-950 h-12 w-full md:w-auto px-8 rounded-xl font-semibold inline-flex justify-center items-center gap-2 mt-8 ">
                        <span>Visit Repository</span>
                        <ArrowUpRight className="size-4" />
                      </button>
                    </Link>
                    {project?.link && (
                      <Link target="_blank" rel="noopener noreferrer" href={project.link}>
                        <button className="bg-white text-gray-950 h-12 w-full md:w-auto px-8 rounded-xl font-semibold inline-flex justify-center items-center gap-2 mt-8 ">
                          <span>Visit</span>
                          <ArrowUpRight className="size-4" />
                        </button>
                      </Link>
                    )}
                    <Link
                      href={`/projects/${project.slug}`}
                      className="h-12 w-full md:w-auto px-8 rounded-xl font-semibold inline-flex justify-center items-center gap-2 mt-8 border border-white/15 hover:border-white transition-all duration-300"
                    >
                      <span>Read case study</span>
                      <ArrowUpRight className="size-4" />
                    </Link>
                  </div>
                </div>
                <div className="relative lg:w=auto lg:max-w-none">
                  <Image
                    src={project.image}
                    alt={project.title}
                    className="mt-8 -mb-4 md:-mb-0 lg:mt-0 lg:absolute lg:h-full lg:w-auto lg:max-w-none outline outline-2 outline-white/20 rounded-lg"
                  />
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
