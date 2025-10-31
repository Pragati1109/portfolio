"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const EXPERIENCES = [
  {
    company: "CCC Intelligent Solutions (CCCIS)",
    role: "Software Engineering Intern – Data / Supply Chain",
    period: "June 2025 – Aug 2025 · Chicago, IL (Remote/Boston)",
    highlights: [
      "Built an AWS Lambda-based DynamoDB → Redshift sync using DynamoDB Streams for real-time change capture.",
      "Added Python-based historical backfill to push older data into Redshift in batched, optimized chunks.",
      "Instrumented CloudWatch logging & metrics to keep ingestion fault-tolerant and observable.",
    ],
    tech: [
      "Java",
      "Spring Boot",
      "AWS Lambda",
      "DynamoDB",
      "Redshift",
      "Python",
      "CloudWatch",
    ],
    logo: "/cccis.png",
  },
  {
    company: "Mastercard",
    role: "Software Engineer – B2B Commercial Cards",
    period: "July 2023 – June 2024 · Pune, India",
    highlights: [
      "Developed and maintained Spring Boot microservices to fetch authorization data, match with posted transactions, and notify customers.",
      "Worked with Kafka + Avro to move from string-based to strongly-typed messages, reducing integration errors.",
      "Monitored pre-prod/prod in Splunk and fixed critical issues quickly, improving reliability.",
    ],
    tech: ["Java", "Spring Boot", "Kafka", "Avro", "Splunk", "PostgreSQL"],
    logo: "/mastercard.png",
  },
  {
    company: "Nuclei",
    role: "Frontend / UI Engineering Intern",
    period: "Jan 2022 – Jun 2022 · Remote",
    highlights: [
      "Implemented Gatsby + Contentful pages (podcasts, blogs, employee handbook) with a mobile-first layout.",
      "Collaborated with design to finalize UI for new sections and standardized component styles.",
      "Improved page speed and content delivery by structuring data coming from the CMS.",
    ],
    tech: ["React", "Gatsby", "Contentful", "Tailwind", "JavaScript"],
    logo: "/nuclei.png",
  },
];

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="relative py-20 bg-gradient-to-b from-black via-[#0a0a0a] to-black"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="text-center mb-14">
          <p className="text-sm uppercase tracking-[0.25em] text-orange-400 mb-3">
            Professional Experience
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-white">
            Where I’ve been working
          </h2>
          <p className="mt-3 text-gray-400 max-w-2xl mx-auto">
            Backend-heavy, cloud-backed work — with a strong frontend/product
            start.
          </p>
        </div>

        {/* Timeline-ish list */}
        <div className="relative">
          {/* vertical line on the left for md+ */}
          <div className="hidden md:block absolute left-5 top-0 bottom-0 w-px bg-gradient-to-b from-orange-500/70 via-orange-500/0 to-transparent" />

          <div className="space-y-8">
            {EXPERIENCES.map((exp, idx) => (
              <motion.article
                key={exp.company}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                viewport={{ once: true, amount: 0.2 }}
                className="relative md:pl-16 bg-white/5 border border-white/5 rounded-2xl p-6 md:p-7 backdrop-blur-sm hover:border-orange-500/40 transition-all duration-300"
              >
                {/* dot on line */}
                <div className="hidden md:flex absolute left-5 top-8 -translate-x-1/2 w-3.5 h-3.5 rounded-full bg-gradient-to-br from-orange-500 to-red-500 shadow-[0_0_20px_rgba(249,115,22,0.6)]" />

                {/* top row: logo + role + period */}
                <div className="flex items-start justify-between gap-4 flex-wrap mb-3">
                  <div className="flex items-center gap-3">
                    {exp.logo && (
                      <div className="flex items-center justify-center w-11 h-11 rounded-xl bg-black/40 border border-white/10 overflow-hidden">
                        <Image
                          src={exp.logo}
                          alt={exp.company}
                          width={44}
                          height={44}
                          className="object-contain"
                        />
                      </div>
                    )}
                    <div>
                      <h3 className="text-lg md:text-xl font-semibold text-white">
                        {exp.role}
                      </h3>
                      <p className="text-orange-300 text-sm font-medium">
                        {exp.company}
                      </p>
                    </div>
                  </div>
                  <span className="text-xs md:text-sm text-gray-400 whitespace-nowrap">
                    {exp.period}
                  </span>
                </div>

                {/* highlights */}
                <ul className="space-y-2 mb-4">
                  {exp.highlights.map((line) => (
                    <li
                      key={line}
                      className="flex gap-2 text-gray-200 text-sm leading-relaxed"
                    >
                      <span className="mt-[6px] h-1.5 w-1.5 rounded-full bg-orange-400 flex-shrink-0" />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>

                {/* Tech pills */}
                <div className="flex flex-wrap gap-2">
                  {exp.tech.map((t) => (
                    <span
                      key={t}
                      className="px-3 py-1 rounded-full bg-orange-500/10 text-orange-200 text-xs border border-orange-500/10"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default ExperienceSection;
