import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import grainImage from "@/assets/images/grain.jpg";
import CheckCircleIcon from "@/assets/icons/check-circle.svg";
import ArrowUpRight from "@/assets/icons/arrow-up-right.svg";
import StarIcon from "@/assets/icons/star.svg";
import SparkleIcon from "@/assets/icons/sparkle.svg";
import Card from "@/components/Card";
import HeroOrbit from "@/components/HeroOrbit";
import SectionHeader from "@/components/SectionHeader";
import SiteNav from "@/components/SiteNav";
import JsonLd from "@/components/JsonLd";
import { ContactSection } from "@/sections/Contact";
import { Footer } from "@/sections/Footer";
import { getProject, projects } from "@/data/projects";

const SITE = "https://www.virenderchauhan.in";

type Props = { params: Promise<{ slug: string }> };

// Only the slugs in src/data/projects.ts exist; anything else is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  const url = `/projects/${project.slug}`;
  return {
    title: project.metaTitle,
    description: project.metaDescription,
    keywords: project.keywords,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      url,
      title: `${project.company}: ${project.title}`,
      description: project.metaDescription,
      images: [{ url: project.image.src, alt: project.imageAlt }],
    },
    twitter: { card: "summary_large_image", images: [project.image.src] },
  };
}

// Same look as the star + serif titles used in the About section cards.
const CardTitle = ({ children }: { children: React.ReactNode }) => (
  <div className="inline-flex items-center gap-2">
    <StarIcon className="size-8 text-emerald-300 shrink-0" />
    <h3 className="font-serif text-2xl md:text-3xl">{children}</h3>
  </div>
);

const Eyebrow = ({ children }: { children: React.ReactNode }) => (
  <div className="bg-gradient-to-r from-emerald-300 to-sky-400 inline-flex gap-2 font-bold uppercase tracking-widest text-sm text-transparent bg-clip-text">
    {children}
  </div>
);

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const others = projects.filter((p) => p.slug !== project.slug);
  const pageUrl = `${SITE}/projects/${project.slug}`;
  const decisionsTitle = project.slug === "prepwise" ? "What I added" : "Design decisions";

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "SoftwareSourceCode",
      name: `${project.company}: ${project.title}`,
      description: project.metaDescription,
      url: pageUrl,
      codeRepository: project.repoLink,
      programmingLanguage: "TypeScript",
      image: `${SITE}${project.image.src}`,
      dateCreated: project.year,
      author: { "@type": "Person", name: "Virender Chauhan", url: SITE },
      keywords: project.keywords.join(", "),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE },
        { "@type": "ListItem", position: 2, name: "Projects", item: `${SITE}/#projects` },
        { "@type": "ListItem", position: 3, name: project.company, item: pageUrl },
      ],
    },
  ];

  return (
    <>
      <JsonLd data={jsonLd} />
      <SiteNav active="Projects" />

      <main>
        {/* Hero: same grain, rings and orbiting sparkles as the homepage hero */}
        <section className="pt-36 pb-16 md:pt-44 lg:pb-20 relative z-0 overflow-x-clip">
          <div className="absolute inset-0 -z-10 [mask-image:linear-gradient(to_bottom,transparent,black_10%,black_70%,transparent)]">
            <div
              className="absolute inset-0 -z-30 opacity-5"
              style={{ backgroundImage: `url(${grainImage.src})` }}
            ></div>
            <div className="size-[620px] hero-ring"></div>
            <div className="size-[820px] hero-ring"></div>
            <div className="size-[1020px] hero-ring"></div>
            <HeroOrbit size={430} rotation={-14} shouldOrbit orbitDuration="30s" shouldSpin spinDuration="20s">
              <SparkleIcon className="size-8 text-emerald-300/20" />
            </HeroOrbit>
            <HeroOrbit size={520} rotation={-41} shouldOrbit orbitDuration="34s">
              <div className="size-2 bg-emerald-300/20 rounded-full"></div>
            </HeroOrbit>
            <HeroOrbit size={550} rotation={20} shouldOrbit orbitDuration="38s" shouldSpin spinDuration="6s">
              <StarIcon className="size-12 text-emerald-300" />
            </HeroOrbit>
            <HeroOrbit size={590} rotation={98} shouldOrbit orbitDuration="40s" shouldSpin spinDuration="6s">
              <StarIcon className="size-8 text-emerald-300" />
            </HeroOrbit>
          </div>

          <div className="container">
            <nav aria-label="Breadcrumb" className="flex justify-center text-sm text-white/50">
              <ol className="inline-flex items-center gap-2">
                <li>
                  <Link href="/" className="hover:text-white transition">Home</Link>
                </li>
                <li aria-hidden>/</li>
                <li>
                  <Link href="/#projects" className="hover:text-white transition">Projects</Link>
                </li>
                <li aria-hidden>/</li>
                <li className="text-white/80">{project.company}</li>
              </ol>
            </nav>

            <div className="flex justify-center mt-8">
              <Eyebrow>
                <span>{project.company}</span>
                <span>&bull;</span>
                <span>{project.year}</span>
              </Eyebrow>
            </div>

            <h1 className="font-serif text-3xl text-center mt-4 tracking-wide md:text-5xl max-w-3xl mx-auto">
              {project.title}
            </h1>
            <p className="mt-4 text-center text-white/60 md:text-lg max-w-2xl mx-auto">
              {project.summary}
            </p>

            <div className="flex flex-col md:flex-row justify-center items-center mt-8 gap-4">
              <Link
                href={project.repoLink}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white text-gray-950 h-12 w-full md:w-auto px-8 rounded-xl font-semibold inline-flex justify-center items-center gap-2"
              >
                <span>Visit Repository</span>
                <ArrowUpRight className="size-4" />
              </Link>
              {project.link && (
                <Link
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex justify-center gap-2 border border-white/15 px-8 h-12 w-full md:w-auto rounded-xl items-center font-semibold hover:border-white transition-all duration-300"
                >
                  <span>Live demo</span>
                  <ArrowUpRight className="size-4" />
                </Link>
              )}
            </div>

            <ul className="flex flex-wrap justify-center gap-2 mt-8 max-w-2xl mx-auto">
              {project.stack.flatMap((g) => g.items).slice(0, 8).map((item) => (
                <li
                  key={item}
                  className="bg-gray-950 border border-gray-800 px-3 py-1 rounded-lg text-sm text-white/80"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Screenshot */}
        <section className="pb-16">
          <div className="container">
            <Card className="p-2 md:p-3">
              <Image
                src={project.image}
                alt={project.imageAlt}
                priority
                sizes="(min-width: 1024px) 1000px, 100vw"
                className="w-full h-auto rounded-2xl"
              />
            </Card>
            {project.note && (
              <Card className="mt-8 p-6 md:p-8">
                <p className="text-white/70 md:text-lg">{project.note}</p>
              </Card>
            )}
          </div>
        </section>

        {/* Problem + approach */}
        <section className="py-16 lg:py-20">
          <div className="container">
            <SectionHeader
              eyebrow="Case study"
              title="The problem and how I built it"
              description="What the app solves, and the pieces that make it work."
            />
            <div className="grid gap-8 mt-12 md:mt-16 lg:grid-cols-5">
              <Card className="p-6 md:p-10 lg:col-span-2">
                <CardTitle>The problem</CardTitle>
                <div className="flex flex-col gap-4 mt-5 text-white/60 md:text-lg">
                  {project.problem.map((para) => (
                    <p key={para}>{para}</p>
                  ))}
                </div>
              </Card>
              <Card className="p-6 md:p-10 lg:col-span-3">
                <CardTitle>How I built it</CardTitle>
                <hr className="border-t-2 border-white/5 mt-5" />
                <ul className="flex flex-col gap-4 mt-5">
                  {project.approach.map((item) => (
                    <li key={item} className="flex gap-2 text-sm md:text-base text-white/60">
                      <CheckCircleIcon className="size-5 md:size-6 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            </div>
          </div>
        </section>

        {/* Decisions */}
        <section className="py-16 lg:py-20">
          <div className="container">
            <SectionHeader
              eyebrow="Under the hood"
              title={decisionsTitle}
              description={
                project.slug === "prepwise"
                  ? "Features I built beyond the original tutorial."
                  : "The choices that shaped the code, and what they cost."
              }
            />
            <div className="grid gap-8 mt-12 md:mt-16 md:grid-cols-2 lg:grid-cols-3">
              {project.decisions.map((d) => (
                <Card key={d.title} className="p-6 md:p-8">
                  <h3 className="font-serif text-xl md:text-2xl">{d.title}</h3>
                  <p className="text-sm md:text-base text-white/60 mt-3">{d.body}</p>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Stack, results, next */}
        <section className="py-16 lg:py-20">
          <div className="container">
            <SectionHeader
              eyebrow="Results"
              title="Stack and outcome"
              description="What it runs on, what it does today, and what I would build next."
            />
            <div className="grid gap-8 mt-12 md:mt-16 lg:grid-cols-3">
              <Card className="p-6 md:p-8">
                <CardTitle>Tech stack</CardTitle>
                <div className="flex flex-col gap-5 mt-5">
                  {project.stack.map((g) => (
                    <div key={g.group}>
                      <Eyebrow>{g.group}</Eyebrow>
                      <ul className="flex flex-wrap gap-2 mt-2">
                        {g.items.map((item) => (
                          <li
                            key={item}
                            className="border border-white/15 bg-white/10 px-3 py-1 rounded-full text-sm"
                          >
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </Card>
              <Card className="p-6 md:p-8">
                <CardTitle>Outcome</CardTitle>
                <ul className="flex flex-col gap-4 mt-5">
                  {project.outcome.map((item) => (
                    <li key={item} className="flex gap-2 text-sm md:text-base text-white/60">
                      <CheckCircleIcon className="size-5 md:size-6 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </Card>
              <Card className="p-6 md:p-8">
                <CardTitle>What&apos;s next</CardTitle>
                <ul className="flex flex-col gap-4 mt-5">
                  {project.nextSteps.map((item) => (
                    <li key={item} className="flex gap-2 text-sm md:text-base text-white/60">
                      <SparkleIcon className="size-5 md:size-6 shrink-0 text-emerald-300" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            </div>
          </div>
        </section>

        {/* More projects */}
        <section className="py-16 lg:py-20">
          <div className="container">
            <SectionHeader
              eyebrow="Portfolio"
              title="More projects"
              description="Other things I have designed and built."
            />
            <div className="grid gap-8 mt-12 md:mt-16 md:grid-cols-2">
              {others.map((p) => (
                <Link key={p.slug} href={`/projects/${p.slug}`} className="group">
                  <Card className="p-6 md:p-8 h-full transition duration-300 group-hover:-translate-y-1">
                    <Eyebrow>
                      <span>{p.company}</span>
                      <span>&bull;</span>
                      <span>{p.year}</span>
                    </Eyebrow>
                    <h3 className="font-serif text-2xl mt-2 md:text-3xl">{p.title}</h3>
                    <Image
                      src={p.image}
                      alt={p.imageAlt}
                      sizes="(min-width: 768px) 480px, 100vw"
                      className="mt-6 w-full h-48 object-cover object-top rounded-lg outline outline-2 outline-white/20"
                    />
                    <span className="inline-flex items-center gap-2 mt-6 font-semibold">
                      Read case study
                      <ArrowUpRight className="size-4" />
                    </span>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>

      <div className="contact-container z-0" id="contact">
        <ContactSection />
        <Footer />
      </div>
    </>
  );
}
