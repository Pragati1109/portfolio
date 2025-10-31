"use client";

import React from "react";
import { motion } from "framer-motion";
import { LogoLoop } from "@/components/LogoLoop";
import { Highlighter } from "@/components/ui/highlighter";

import {
  IconBrandReact,
  IconBrandNodejs,
  IconBrandJavascript,
  IconBrandTypescript,
  IconBrandHtml5,
  IconBrandCss3,
  IconBrandTailwind,
  IconBrandGithub,
  IconBrandGit,
  IconBrandPython,
  IconBrandAws,
  IconServer,
  IconDatabase,
  IconApi,
  IconCode,
} from "@tabler/icons-react";

const ImagePill = ({ src, alt, label }) => (
    <div
      className="flex items-center gap-3 sm:gap-4 bg-gradient-to-r from-gray-800/60 to-gray-900/60 backdrop-blur-sm px-4 sm:px-6 py-2.5 sm:py-3 rounded-full border border-gray-700/30 shadow-[0_10px_30px_rgba(0,0,0,0.15)]"
      style={{ minHeight: "58px" }}
    >
      <div className="h-9 w-9 sm:h-10 sm:w-10 rounded-full bg-white flex items-center justify-center overflow-hidden border border-white/40 shadow-sm">
        <img
          src={src}
          alt={alt}
          className="h-6 w-auto object-contain"
        />
      </div>
  
      <span className="text-white font-semibold text-sm sm:text-base">
        {label ?? alt}
      </span>
    </div>
  );
  

const primarySkillLogos = [
  {
    node: (
      <div className="flex items-center gap-2 sm:gap-3 glass-effect px-3 sm:px-6 py-2 sm:py-3 rounded-full border border-cyan-400/30 glow-box group hover:border-cyan-400/50 transition-all duration-300">
        <IconBrandReact
          className="text-cyan-400 glow-text group-hover:scale-110 transition-transform duration-300"
          size={24}
        />
        <span className="text-white font-semibold text-sm sm:text-base">
          React / Next.js
        </span>
      </div>
    ),
    alt: "React / Next.js",
  },
  {
    node: (
      <div className="flex items-center gap-2 sm:gap-3 glass-effect px-3 sm:px-6 py-2 sm:py-3 rounded-full border border-emerald-400/30 group hover:border-emerald-400/50 transition-all duration-300">
        <IconServer
          className="text-emerald-400 group-hover:scale-110 transition-transform duration-300"
          size={24}
        />
        <span className="text-white font-semibold text-sm sm:text-base">
          Java • Spring Boot
        </span>
      </div>
    ),
    alt: "Java Spring Boot",
  },
  {
    node: (
      <div className="flex items-center gap-2 sm:gap-3 bg-gradient-to-r from-gray-800/50 to-gray-900/50 backdrop-blur-sm px-3 sm:px-6 py-2 sm:py-3 rounded-full border border-gray-700/30">
        <IconBrandNodejs className="text-green-500" size={24} />
        <span className="text-white font-semibold text-sm sm:text-base">
          Node.js • Express
        </span>
      </div>
    ),
    alt: "Node.js",
  },
  {
    node: (
      <div className="flex items-center gap-2 sm:gap-3 glass-effect px-3 sm:px-6 py-2 sm:py-3 rounded-full border border-yellow-400/30 group hover:border-yellow-400/50 transition-all duration-300">
        <IconBrandJavascript
          className="text-yellow-400 group-hover:scale-110 transition-transform duration-300"
          size={24}
        />
        <span className="text-white font-semibold text-sm sm:text-base">
          JavaScript (ES6+)
        </span>
      </div>
    ),
    alt: "JavaScript",
  },
  {
    node: (
      <div className="flex items-center gap-2 sm:gap-3 bg-gradient-to-r from-gray-800/50 to-gray-900/50 backdrop-blur-sm px-3 sm:px-6 py-2 sm:py-3 rounded-full border border-gray-700/30">
        <IconBrandTypescript className="text-blue-500" size={24} />
        <span className="text-white font-semibold text-sm sm:text-base">
          TypeScript
        </span>
      </div>
    ),
    alt: "TypeScript",
  },
  {
    node: (
      <div className="flex items-center gap-2 sm:gap-3 bg-gradient-to-r from-gray-800/50 to-gray-900/50 backdrop-blur-sm px-3 sm:px-6 py-2 sm:py-3 rounded-full border border-gray-700/30">
        <IconBrandHtml5 className="text-orange-500" size={24} />
        <span className="text-white font-semibold text-sm sm:text-base">
          HTML5
        </span>
      </div>
    ),
    alt: "HTML5",
  },
  {
    node: (
      <div className="flex items-center gap-2 sm:gap-3 bg-gradient-to-r from-gray-800/50 to-gray-900/50 backdrop-blur-sm px-3 sm:px-6 py-2 sm:py-3 rounded-full border border-gray-700/30">
        <IconBrandCss3 className="text-blue-500" size={24} />
        <span className="text-white font-semibold text-sm sm:text-base">
          CSS3
        </span>
      </div>
    ),
    alt: "CSS3",
  },
  {
    node: (
      <div className="flex items-center gap-2 sm:gap-3 bg-gradient-to-r from-gray-800/50 to-gray-900/50 backdrop-blur-sm px-3 sm:px-6 py-2 sm:py-3 rounded-full border border-gray-700/30">
        <IconBrandTailwind className="text-teal-300" size={24} />
        <span className="text-white font-semibold text-sm sm:text-base">
          Tailwind CSS
        </span>
      </div>
    ),
    alt: "Tailwind CSS",
  },
  {
    node: (
      <div className="flex items-center gap-2 sm:gap-3 glass-effect px-3 sm:px-6 py-2 sm:py-3 rounded-full border border-orange-400/30 group hover:border-orange-400/60 transition-all duration-300">
        <IconBrandAws className="text-orange-200" size={24} />
        <span className="text-white font-semibold text-sm sm:text-base">
          AWS (Lambda, EC2, S3)
        </span>
      </div>
    ),
    alt: "AWS",
  },
  {
    node: (
      <div className="flex items-center gap-2 sm:gap-3 bg-gradient-to-r from-gray-800/50 to-gray-900/50 backdrop-blur-sm px-3 sm:px-6 py-2 sm:py-3 rounded-full border border-gray-700/30">
        <IconDatabase className="text-purple-200" size={24} />
        <span className="text-white font-semibold text-sm sm:text-base">
          MySQL • PostgreSQL
        </span>
      </div>
    ),
    alt: "SQL Databases",
  },
  {
    node: (
      <div className="flex items-center gap-2 sm:gap-3 bg-gradient-to-r from-gray-800/50 to-gray-900/50 backdrop-blur-sm px-3 sm:px-6 py-2 sm:py-3 rounded-full border border-gray-700/30">
        <IconApi className="text-orange-400" size={24} />
        <span className="text-white font-semibold text-sm sm:text-base">
          REST APIs • Postman
        </span>
      </div>
    ),
    alt: "REST APIs",
  },
  {
    node: (
      <div className="flex items-center gap-2 sm:gap-3 bg-gradient-to-r from-gray-800/50 to-gray-900/50 backdrop-blur-sm px-3 sm:px-6 py-2 sm:py-3 rounded-full border border-gray-700/30">
        <IconBrandPython className="text-yellow-200" size={24} />
        <span className="text-white font-semibold text-sm sm:text-base">
          Python (Flask / ML utils)
        </span>
      </div>
    ),
    alt: "Python",
  },
];

// all image-y ones are now pills too 🔥
const secondarySkillLogos = [
  {
    node: (
      <ImagePill src="/logos/kafka.png" alt="Apache Kafka" label="Kafka • Avro" />
    ),
    alt: "Kafka",
  },
  {
    node: (
      <ImagePill src="/logos/splunk.png" alt="Splunk" label="Splunk (Monitoring)" />
    ),
    alt: "Splunk",
  },
  {
    node: (
      <ImagePill
        src="/logos/dynamodb.png"
        alt="DynamoDB"
        label="DynamoDB (Streams)"
      />
    ),
    alt: "DynamoDB",
  },
  {
    node: (
      <ImagePill
        src="/logos/redshift.png"
        alt="Amazon Redshift"
        label="Redshift (Analytics)"
      />
    ),
    alt: "Redshift",
  },
  {
    node: (
      <ImagePill src="/logos/mongodb.png" alt="MongoDB" label="MongoDB" />
    ),
    alt: "MongoDB",
  },
  {
    node: <ImagePill src="/logos/docker.png" alt="Docker" label="Docker" />,
    alt: "Docker",
  },
  {
    node: (
      <ImagePill src="/logos/kubernetes.png" alt="Kubernetes" label="Kubernetes" />
    ),
    alt: "Kubernetes",
  },
  {
    node: <ImagePill src="/logos/gatsby.png" alt="Gatsby" label="Gatsby" />,
    alt: "Gatsby",
  },
  {
    node: (
      <ImagePill
        src="/logos/contentful.png"
        alt="Contentful"
        label="Contentful (CMS)"
      />
    ),
    alt: "Contentful",
  },
  {
    node: (
      <div className="flex items-center gap-2 sm:gap-3 bg-gradient-to-r from-gray-800/40 to-gray-900/40 backdrop-blur-sm px-3 sm:px-6 py-2 sm:py-3 rounded-full border border-gray-700/20">
        <IconBrandGithub className="text-white" size={24} />
        <span className="text-white font-semibold text-sm sm:text-base">
          GitHub / Actions
        </span>
      </div>
    ),
    alt: "GitHub Actions",
  },
  {
    node: (
      <div className="flex items-center gap-2 sm:gap-3 bg-gradient-to-r from-gray-800/40 to-gray-900/40 backdrop-blur-sm px-3 sm:px-6 py-2 sm:py-3 rounded-full border border-gray-700/20">
        <IconBrandGit className="text-red-400" size={24} />
        <span className="text-white font-semibold text-sm sm:text-base">
          Git • Agile
        </span>
      </div>
    ),
    alt: "Git",
  },
  {
    node: (
      <div className="flex items-center gap-2 sm:gap-3 bg-gradient-to-r from-gray-800/40 to-gray-900/40 backdrop-blur-sm px-3 sm:px-6 py-2 sm:py-3 rounded-full border border-gray-700/20">
        <IconCode className="text-green-200" size={22} />
        <span className="text-white font-semibold text-sm sm:text-base">
          JUnit • Testing
        </span>
      </div>
    ),
    alt: "JUnit",
  },
];

export function SkillsSection() {
  return (
    <section id="skills" className="py-20 px-4 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-black via-gray-900 to-black" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,107,53,0.12),transparent_55%)]" />

      <div className="container mx-auto max-w-6xl relative z-10">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Technical{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-red-600">
              Skills
            </span>
          </h2>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto mb-8">
            Things I’ve actually used in projects, internships, and course work —
            to build{" "}
            <Highlighter action="underline" color="#FF9800">
              Java/Spring Boot
            </Highlighter>{" "}
            services,{" "}
              React / Next.js
            frontends, and{" "}
            <Highlighter action="underline" color="#FF9800">
              AWS-based
            </Highlighter>{" "}
            data flows.
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-orange-500 to-red-600 mx-auto rounded-full" />
        </motion.div>

        {/* Row 1 */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.15 }}
          viewport={{ once: true }}
          className="mb-10 sm:mb-14"
        >
          <div className="block sm:hidden">
            <LogoLoop
              logos={primarySkillLogos}
              speed={40}
              direction="left"
              logoHeight={60}
              gap={20}
              pauseOnHover
              fadeOut
              fadeOutColor="rgba(0,0,0,1)"
              scaleOnHover
              ariaLabel="Primary skills"
              className="py-4"
            />
          </div>
          <div className="hidden sm:block">
            <LogoLoop
              logos={primarySkillLogos}
              speed={65}
              direction="left"
              logoHeight={68}
              gap={32}
              pauseOnHover
              fadeOut
              fadeOutColor="rgba(0,0,0,1)"
              scaleOnHover
              ariaLabel="Primary skills"
              className="py-6"
            />
          </div>
        </motion.div>

        {/* Row 2 */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
        >
          <div className="block sm:hidden">
            <LogoLoop
              logos={secondarySkillLogos}
              speed={30}
              direction="right"
              logoHeight={58}
              gap={20}
              pauseOnHover
              fadeOut
              fadeOutColor="rgba(0,0,0,1)"
              scaleOnHover
              ariaLabel="Backend, data and tooling skills"
              className="py-3 opacity-85"
            />
          </div>
          <div className="hidden sm:block">
            <LogoLoop
              logos={secondarySkillLogos}
              speed={50}
              direction="right"
              logoHeight={62}
              gap={30}
              pauseOnHover
              fadeOut
              fadeOutColor="rgba(0,0,0,1)"
              scaleOnHover
              ariaLabel="Backend, data and tooling skills"
              className="py-5 opacity-85"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default SkillsSection;
