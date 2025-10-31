"use client";

import Image from "next/image";
import ContactForm from "@/components/ContactForm";
import { ResponsiveNavbar } from "@/components/navbar";
import { HeroSection } from "@/components/hero-section";
import LogoLoop from "@/components/LogoLoop";
import { ProjectFollowingPointer } from "@/components/ProjectFollowingPointer";
import { motion } from "framer-motion";
import {
  IconCode,
  IconDatabase,
  IconBrandReact,
  IconBrandNodejs,
  IconBrandPython,
  IconBrandJavascript,
  IconBrandHtml5,
  IconBrandCss3,
  IconBrandTailwind,
  IconBrandMongodb,
  IconBrandFirebase,
  IconBrandTypescript,
  IconBrandGit,
  IconDeviceDesktop,
  IconMail,
  IconBrandLinkedin,
  IconBrandGithub,
  IconExternalLink,
  IconDownload,
  IconMapPin,
  IconPhone,
  IconSchool,
  IconCertificate,
  IconCalendar,
  IconTrophy,
  IconApi,
  IconFlask,
  IconBrandRedux,
  IconChartBar,
  IconChartLine,
  IconTerminal,
  IconBrandNextjs,
  IconDatabase as IconPostgreSQL,
  IconBrandSocketIo,
  IconBrandDocker,
  IconBrandStripe,
  IconServer,
  IconWorldWww,
  IconBolt,
} from "@tabler/icons-react";
import { Highlighter } from "@/components/ui/highlighter";
import ExperienceSection from "@/components/experience-section";
import EducationSection from "@/components/education-section";
import SkillsSection from "@/components/skills-section";
import ProjectsSection from "@/components/projects-section";

export default function Home() {
  // Function to get tech icon and color
  const getTechIconAndColor = (tech) => {
    const techMap = {
      React: { icon: IconBrandReact, color: "text-cyan-400" },
      "Next.js": { icon: IconBrandNextjs, color: "text-white" },
      "Node.js": { icon: IconBrandNodejs, color: "text-green-500" },
      JavaScript: { icon: IconBrandJavascript, color: "text-yellow-400" },
      TypeScript: { icon: IconBrandTypescript, color: "text-blue-500" },
      Python: { icon: IconBrandPython, color: "text-blue-400" },
      "Tailwind CSS": { icon: IconBrandTailwind, color: "text-cyan-400" },
      MongoDB: { icon: IconBrandMongodb, color: "text-green-500" },
      PostgreSQL: { icon: IconPostgreSQL, color: "text-blue-600" },
      Firebase: { icon: IconBrandFirebase, color: "text-yellow-500" },
      "Redux Toolkit": { icon: IconBrandRedux, color: "text-purple-500" },
      "Chart.js": { icon: IconChartBar, color: "text-pink-400" },
      RapidAPI: { icon: IconApi, color: "text-blue-400" },
      "Socket.io": { icon: IconBrandSocketIo, color: "text-white" },
      Prisma: { icon: IconDatabase, color: "text-gray-300" },
      Flask: { icon: IconFlask, color: "text-gray-300" },
      TensorFlow: { icon: IconBolt, color: "text-orange-500" },
      "TensorFlow.js": { icon: IconBolt, color: "text-orange-400" },
      Docker: { icon: IconBrandDocker, color: "text-blue-400" },
      Express: { icon: IconServer, color: "text-gray-300" },
      Stripe: { icon: IconBrandStripe, color: "text-indigo-500" },
      JWT: { icon: IconWorldWww, color: "text-gray-400" },
      OpenAI: { icon: IconBolt, color: "text-green-400" },
      "Framer Motion": { icon: IconBolt, color: "text-pink-500" },
      Pandas: { icon: IconChartBar, color: "text-blue-400" },
      Matplotlib: { icon: IconChartLine, color: "text-green-400" },
      argparse: { icon: IconTerminal, color: "text-gray-400" },
      Streamlit: { icon: IconBolt, color: "text-red-500" },
      LangChain: { icon: IconBolt, color: "text-green-500" },
      Ollama: { icon: IconBolt, color: "text-purple-500" },
      "Spring Boot": { icon: IconServer, color: "text-emerald-400" },
      Kafka: { icon: IconBolt, color: "text-amber-400" },
      Avro: { icon: IconDatabase, color: "text-sky-300" },
      AWS: { icon: IconWorldWww, color: "text-yellow-300" },
    };

    return techMap[tech] || { icon: IconCode, color: "text-gray-400" };
  };

  const skills = [
    { name: "Frontend Development (React/Next.js)", icon: IconBrandReact, level: 90 },
    { name: "Backend Development (Java/Spring Boot, Node.js)", icon: IconBrandNodejs, level: 90 },
    { name: "Cloud & DevOps (AWS, CI/CD, Docker)", icon: IconBrandDocker, level: 80 },
    { name: "Data Pipelines (Kafka/Avro, Redshift, DynamoDB)", icon: IconDatabase, level: 85 },
    { name: "Python Programming (Pandas/ML)", icon: IconBrandPython, level: 82 },
    { name: "Database Management (PostgreSQL/MongoDB)", icon: IconPostgreSQL, level: 84 },
  ];

  const skillLogos = [
    {
      node: (
        <div className="flex items-center gap-2 sm:gap-3 glass-effect px-3 sm:px-6 py-2 sm:py-3 rounded-full border border-cyan-400/30 glow-box group hover:border-cyan-400/50 transition-all duration-300">
          <IconBrandReact
            className="text-cyan-400 glow-text group-hover:scale-110 transition-transform duration-300"
            size={24}
          />
          <span className="text-white font-medium sm:font-semibold text-sm sm:text-base">
            React
          </span>
        </div>
      ),
      alt: "React",
    },
    {
      node: (
        <div className="flex items-center gap-2 sm:gap-3 glass-effect px-3 sm:px-6 py-2 sm:py-3 rounded-full border border-emerald-400/30 glow-box group hover:border-emerald-400/50 transition-all duration-300">
          <IconServer
            className="text-emerald-400 glow-text group-hover:scale-110 transition-transform duration-300"
            size={24}
          />
          <span className="text-white font-medium sm:font-semibold text-sm sm:text-base">
            Spring Boot
          </span>
        </div>
      ),
      alt: "Spring Boot",
    },
    {
      node: (
        <div className="flex items-center gap-2 sm:gap-3 bg-gradient-to-r from-gray-800/50 to-gray-900/50 backdrop-blur-sm px-3 sm:px-6 py-2 sm:py-3 rounded-full border border-gray-700/30">
          <IconBrandHtml5 className="text-orange-500" size={24} />
          <span className="text-white font-medium sm:font-semibold text-sm sm:text-base">
            HTML
          </span>
        </div>
      ),
      alt: "HTML",
    },
    {
      node: (
        <div className="flex items-center gap-2 sm:gap-3 bg-gradient-to-r from-gray-800/50 to-gray-900/50 backdrop-blur-sm px-3 sm:px-6 py-2 sm:py-3 rounded-full border border-gray-700/30">
          <IconBrandCss3 className="text-blue-500" size={24} />
          <span className="text-white font-medium sm:font-semibold text-sm sm:text-base">
            CSS
          </span>
        </div>
      ),
      alt: "CSS",
    },
    {
      node: (
        <div className="flex items-center gap-2 sm:gap-3 bg-gradient-to-r from-gray-800/50 to-gray-900/50 backdrop-blur-sm px-3 sm:px-6 py-2 sm:py-3 rounded-full border border-gray-700/30">
          <IconBrandTailwind className="text-teal-400" size={24} />
          <span className="text-white font-medium sm:font-semibold text-sm sm:text-base">
            Tailwind CSS
          </span>
        </div>
      ),
      alt: "Tailwind CSS",
    },
    {
      node: (
        <div className="flex items-center gap-2 sm:gap-3 bg-gradient-to-r from-gray-800/50 to-gray-900/50 backdrop-blur-sm px-3 sm:px-6 py-2 sm:py-3 rounded-full border border-gray-700/30">
          <IconBrandNodejs className="text-green-600" size={24} />
          <span className="text-white font-medium sm:font-semibold text-sm sm:text-base">
            Node.js
          </span>
        </div>
      ),
      alt: "Node.js",
    },
    {
      node: (
        <div className="flex items-center gap-2 sm:gap-3 bg-gradient-to-r from-gray-800/50 to-gray-900/50 backdrop-blur-sm px-3 sm:px-6 py-2 sm:py-3 rounded-full border border-gray-700/30">
          <IconCode className="text-gray-400" size={24} />
          <span className="text-white font-medium sm:font-semibold text-sm sm:text-base">
            Express.js
          </span>
        </div>
      ),
      alt: "Express.js",
    },
    {
      node: (
        <div className="flex items-center gap-2 sm:gap-3 bg-gradient-to-r from-gray-800/50 to-gray-900/50 backdrop-blur-sm px-3 sm:px-6 py-2 sm:py-3 rounded-full border border-gray-700/30">
          <IconApi className="text-orange-400" size={24} />
          <span className="text-white font-medium sm:font-semibold text-sm sm:text-base">
            Postman
          </span>
        </div>
      ),
      alt: "Postman",
    },
    {
      node: (
        <div className="flex items-center gap-2 sm:gap-3 bg-gradient-to-r from-gray-800/50 to-gray-900/50 backdrop-blur-sm px-3 sm:px-6 py-2 sm:py-3 rounded-full border border-gray-700/30">
          <IconBrandMongodb className="text-green-500" size={24} />
          <span className="text-white font-medium sm:font-semibold text-sm sm:text-base">
            MongoDB
          </span>
        </div>
      ),
      alt: "MongoDB",
    },
    {
      node: (
        <div className="flex items-center gap-2 sm:gap-3 glass-effect px-3 sm:px-6 py-2 sm:py-3 rounded-full border border-yellow-400/30 glow-box group hover:border-yellow-400/50 transition-all duration-300">
          <IconBrandJavascript
            className="text-yellow-400 glow-text group-hover:scale-110 transition-transform duration-300"
            size={24}
          />
          <span className="text-white font-medium sm:font-semibold text-sm sm:text-base">
            JavaScript
          </span>
        </div>
      ),
      alt: "JavaScript",
    },
    {
      node: (
        <div className="flex items-center gap-2 sm:gap-3 bg-gradient-to-r from-gray-800/50 to-gray-900/50 backdrop-blur-sm px-3 sm:px-6 py-2 sm:py-3 rounded-full border border-gray-700/30">
          <IconBrandTypescript className="text-blue-600" size={24} />
          <span className="text-white font-medium sm:font-semibold text-sm sm:text-base">
            TypeScript
          </span>
        </div>
      ),
      alt: "TypeScript",
    },
    {
      node: (
        <div className="flex items-center gap-2 sm:gap-3 bg-gradient-to-r from-gray-800/50 to-gray-900/50 backdrop-blur-sm px-3 sm:px-6 py-2 sm:py-3 rounded-full border border-gray-700/30">
          <IconBrandGithub className="text-white" size={24} />
          <span className="text-white font-medium sm:font-semibold text-sm sm:text-base">
            GitHub
          </span>
        </div>
      ),
      alt: "GitHub",
    },
    {
      node: (
        <div className="flex items-center gap-2 sm:gap-3 bg-gradient-to-r from-gray-800/50 to-gray-900/50 backdrop-blur-sm px-3 sm:px-6 py-2 sm:py-3 rounded-full border border-gray-700/30">
          <IconBrandGit className="text-red-500" size={24} />
          <span className="text-white font-medium sm:font-semibold text-sm sm:text-base">
            Git
          </span>
        </div>
      ),
      alt: "Git",
    },
  ];

  const projects = [
    {
      title: "DynamoDB → Redshift Sync (Real-time + Historical)",
      description:
        "• Built an AWS Lambda (Spring Boot) to stream DynamoDB changes via Streams into Redshift for analytics; added CloudWatch metrics/logging for fault-tolerant ingestion.\n• Automated historical backfill with a Python batch loader (chunked inserts), schema-tuned Redshift tables, and batched SQL to cut load time by ~43%.\n• Outcome: reliable near-real-time analytics with consistent end-to-end data checks.",
      image: "/images/projects/ddb-redshift.png",
      tech: ["Spring Boot", "AWS", "Kafka", "Avro", "PostgreSQL"],
      github: "#",
      live: "#",
    },
    {
      title: "PhD Admissions Portal (COEP) – MERN + AWS",
      description:
        "• Led a team of 5 to design and ship a secure portal with role-based access, multi-step document verification, and notifications; reduced committee effort by ~50%.\n• Deployed on AWS EC2, standardized responsive UI, and set up CI for quicker releases.",
      image: "/images/projects/phd-portal.png",
      tech: ["React", "Node.js", "Express", "MongoDB", "AWS"],
      github: "#",
      live: "#",
    },
    {
      title: "pH Prediction & Monitoring – FastAPI + LSTM",
      description:
        "• Full-stack system with real-time pH feed, LSTM forecasting, and trend labels; React UI shows live vs. predicted series.\n• Backend: FastAPI, model serving, secure endpoints; integrated S3/RDS in a later cloud-native variant.",
      image: "/images/projects/ph-monitor.png",
      tech: ["Python", "FastAPI", "Pandas", "Matplotlib", "React"],
      github: "#",
      live: "#",
    },
    {
      title: "Fashion Recommendation System (Skin-tone → Colors)",
      description:
        "• Detected skin tone from images and recommended outfit color palettes; built with OpenCV + heuristics and later ML mapping.\n• Delivered a React frontend with an analysis flow and color suggestions UI.",
      image: "/images/projects/fashion-rec.png",
      tech: ["Python", "OpenCV", "React", "Tailwind CSS"],
      github: "#",
      live: "#",
    },
    {
      title: "CirQuip – Campus Networking App (React Native)",
      description:
        "• Implemented UI for Sign-In/Sign-Up and marketplace pages; app crossed 500+ downloads in two weeks.\n• Drove navigation, state, and component patterns for a smooth mobile UX.",
      image: "/images/projects/cirquip.png",
      tech: ["React", "React Native", "Redux Toolkit"],
      github: "#",
      live: "#",
    },
  ];

  return (
    <>
      <ResponsiveNavbar />
      <main className="min-h-screen bg-black">
        {/* Hero Section */}
        <HeroSection />

        {/* About Section */}
        <section
  id="about"
  className="w-full py-20 bg-gradient-to-b from-[#1a0f0a] via-[#160c09] to-[#060809]"
>
  <div className="max-w-4xl mx-auto px-4 text-center">
    {/* heading */}
    <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
      About <span className="text-orange-400">Me</span>
    </h2>
    <div className="w-20 h-1 bg-gradient-to-r from-orange-400 to-red-500 mx-auto mb-10 rounded-full" />

    {/* title */}
    <h3 className="text-2xl md:text-3xl font-semibold text-white mb-6">
      Pragati Narote — Full-Stack &amp; Backend Engineer
    </h3>

    {/* paragraph */}
    <p className="text-gray-200 leading-relaxed mb-6">
      MS in Information Systems candidate at <span className="font-semibold">Northeastern University (Boston)</span>.
      I build reliable, scalable systems with <span className="font-semibold">Java/Spring Boot, React/Next.js, Node.js, and AWS</span>,
      and I’ve shipped Kafka/Avro-based data flows and cloud-native apps with CI/CD.
    </p>

    <p className="text-gray-200 leading-relaxed mb-8">
      Recent work includes an <span className="font-semibold">AWS DynamoDB → Redshift</span> analytics pipeline
      (real-time + historical), a <span className="font-semibold">MERN PhD Admissions Portal</span> used at COEP,
      an <span className="font-semibold">LSTM-driven pH monitoring system</span>, and a
      <span className="font-semibold"> fashion color recommendation</span> tool powered by image processing.
    </p>

    {/* little badges */}
    <div className="flex flex-wrap justify-center gap-4 text-sm">
      <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#0f0f0f]/60 text-orange-400 border border-orange-500/20">
        📍 Boston, MA, USA
      </span>
      <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#0f0f0f]/60 text-amber-200 border border-amber-500/15">
        ✉️ Open to 2026 new-grad SWE roles
      </span>
    </div>
  </div>
</section>


        <ExperienceSection/>

        <EducationSection/>

        <SkillsSection/>

        <ProjectsSection/>
      
        {/* Contact Section */}
        <section id="contact" className="py-20 px-4 relative">
          <div className="absolute inset-0 bg-gradient-to-br from-black via-gray-900 to-black" />

          <div className="container mx-auto max-w-4xl relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
                Let&apos;s{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-red-600">
                  Connect
                </span>
              </h2>
              <p className="text-gray-300 text-lg max-w-2xl mx-auto">
                Ready to bring your{" "}
                <Highlighter action="underline" color="#FF9800">
                  ideas to life
                </Highlighter>
                ? Let&apos;s discuss your{" "}
                <Highlighter action="highlight" color="#87CEFA">
                  next project
                </Highlighter>
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-8 md:gap-12">
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
                className="space-y-6 sm:space-y-8"
              >
                <div>
                  <h3 className="text-xl sm:text-2xl font-semibold text-white mb-6">
                    Get in Touch
                  </h3>
                  <div className="space-y-4">
                    <div className="flex items-center gap-3 sm:gap-4 text-gray-300">
                      <div className="p-2 sm:p-3 bg-gradient-to-br from-orange-500/20 to-red-600/20 rounded-lg">
                        <IconMail
                          size={18}
                          className="text-orange-400 sm:w-5 sm:h-5"
                        />
                      </div>
                      <div>
                        <p className="font-medium text-sm sm:text-base">
                          Email
                        </p>
                        <p className="text-orange-400 text-sm sm:text-base break-all">
                          narote.p@northeastern.edu
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-4 text-gray-300">
                      <div className="p-3 bg-gradient-to-br from-orange-500/20 to-red-600/20 rounded-lg">
                        <IconPhone size={20} className="text-orange-400" />
                      </div>
                      <div>
                        <p className="font-medium">Phone</p>
                        <p className="text-orange-400">+1 (857) 423-8784</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-4 text-gray-300">
                      <div className="p-3 bg-gradient-to-br from-orange-500/20 to-red-600/20 rounded-lg">
                        <IconMapPin size={20} className="text-orange-400" />
                      </div>
                      <div>
                        <p className="font-medium">Location</p>
                        <p className="text-orange-400">Boston, MA, USA</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex gap-4">
                  <motion.a
                    href="https://www.linkedin.com/in/pragatinarote/"
                    target="_blank"
                    className="p-3 bg-gradient-to-br from-gray-700/50 to-gray-800/50 rounded-lg border border-gray-600/30 hover:border-orange-500/50 transition-all duration-300"
                    whileHover={{ scale: 1.1, y: -2 }}
                  >
                    <IconBrandLinkedin size={24} className="text-orange-400" />
                  </motion.a>
                  <motion.a
                    href="#"
                    target="_blank"
                    className="p-3 bg-gradient-to-br from-gray-700/50 to-gray-800/50 rounded-lg border border-gray-600/30 hover:border-orange-500/50 transition-all duration-300"
                    whileHover={{ scale: 1.1, y: -2 }}
                  >
                    <IconBrandGithub size={24} className="text-orange-400" />
                  </motion.a>
                  <motion.a
                    href="https://drive.google.com/file/d/1EYO1GsaPEpGYC5upygf_uIIuDHCP2hx0/view?usp=drive_link"
                    target="_blank"
                    className="p-3 bg-gradient-to-br from-gray-700/50 to-gray-800/50 rounded-lg border border-gray-600/30 hover:border-orange-500/50 transition-all duration-300"
                    whileHover={{ scale: 1.1, y: -2 }}
                  >
                    <IconDownload size={24} className="text-orange-400" />
                  </motion.a>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
                className="bg-gradient-to-br from-gray-800/30 to-gray-900/30 backdrop-blur-sm rounded-xl p-8 border border-gray-700/30"
              >
                <ContactForm />
              </motion.div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="py-8 px-4 border-t border-gray-800">
          <div className="container mx-auto max-w-6xl text-center">
            <p className="text-gray-400">
              © 2025 Pragati Narote. All rights reserved. Built with ❤️ using
              Next.js
            </p>
          </div>
        </footer>
      </main>
    </>
  );
}
