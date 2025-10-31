"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const neuCoursework = [
  "Application Eng & Development",
  "Data Management & Database Design",
  "Program Structures & Algorithms",
  "Network Structures & Cloud Computing",
  "Concepts of OOP / Java",
  "HPC / AI (elective)",
];

const coepCoursework = [
  "Advanced Computer Algorithms",
  "Operating Systems",
  "Information Technology & Computer Networks",
  "Data Structures",
];

export default function EducationSection() {
  return (
    <section
      id="education"
      className="relative py-20 bg-gradient-to-b from-[#1F1A17] via-[#171311] to-[#0E0B0A]"
    >
      <div className="max-w-6xl mx-auto px-4 space-y-10">
        {/* Heading */}
        <div className="text-center space-y-3">
          <h2 className="text-4xl md:text-5xl font-bold text-[#F6F0E9]">
            My <span className="text-[#C67C4E]">Education</span>
          </h2>
          <p className="text-[#EAD9C8]/80 max-w-2xl mx-auto">
            Academic journey and continuous growth in building scalable, cloud-native,
            API-first systems.
          </p>
          <div className="w-20 h-1 bg-gradient-to-r from-[#C67C4E] to-[#F6F0E9] mx-auto rounded-full" />
        </div>

        <div className="space-y-8">
          {/* NEU CARD */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5 }}
            className="relative bg-[#13100E]/80 border border-[#F6F0E9]/5 rounded-3xl p-6 md:p-8 flex flex-col gap-6 md:flex-row md:items-start shadow-[0_20px_50px_rgba(0,0,0,0.25)]"
          >
            {/* logo */}
            <div className="w-16 h-16 rounded-2xl bg-[#C67C4E]/10 border border-[#C67C4E]/40 flex items-center justify-center flex-shrink-0 overflow-hidden">
              <Image
                src="/neu.png" // your NU logo
                alt="Northeastern University"
                width={48}
                height={48}
                className="object-contain"
              />
            </div>

            {/* content */}
            <div className="flex-1 space-y-3">
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-3">
                <div>
                  <h3 className="text-2xl md:text-3xl font-semibold text-[#F6F0E9]">
                    M.S. in Information Systems (GPA: 3.843)
                  </h3>
                  <p className="text-[#F6F0E9]/90 font-medium">
                    Northeastern University
                  </p>
                  <p className="text-[#EAD9C8]/70 text-sm">
                    Boston, MA, USA
                  </p>
                </div>
                <p className="text-sm text-[#EAD9C8]/60 whitespace-nowrap">
                  2024 – 2026 (expected May 2026)
                </p>
              </div>

              {/* list version of coursework */}
              <div className="space-y-2">
                <p className="text-sm font-semibold text-[#F6F0E9]">
                  Coursework:
                </p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {neuCoursework.map((course) => (
                    <li
                      key={course}
                      className="flex items-start gap-2 text-sm text-[#EAD9C8]/85"
                    >
                      <span className="mt-1 w-1.5 h-1.5 rounded-full bg-[#C67C4E] flex-shrink-0" />
                      <span>{course}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>

          {/* COEP CARD */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="relative bg-[#13100E]/80 border border-[#F6F0E9]/5 rounded-3xl p-6 md:p-8 flex flex-col gap-6 md:flex-row md:items-start"
          >
            <div className="w-16 h-16 rounded-2xl bg-[#C67C4E]/10 border border-[#C67C4E]/40 flex items-center justify-center overflow-hidden">
              <Image
                src="/coep.png"
                alt="COEP"
                width={48}
                height={48}
                className="object-contain"
              />
            </div>
            <div className="flex-1 space-y-3">
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-3">
                <div>
                  <h3 className="text-2xl md:text-3xl font-semibold text-[#F6F0E9]">
                    B.Tech. in Electrical Engineering
                  </h3>
                  <h5 className="text-sm md:text-base font-medium text-[#F6F0E9]/75 mt-1">
                    (Minor in Computer Engineering)
                </h5>
                  <p className="text-[#F6F0E9]/90">
                    COEP Technological University (College of Engineering Pune)
                  </p>
                  <p className="text-[#EAD9C8]/70 text-sm">
                    Pune, Maharashtra, India
                  </p>
                </div>
                <p className="text-sm text-[#EAD9C8]/60 whitespace-nowrap">
                  2018 – 2022 · Completed
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                <span className="px-4 py-1 rounded-full bg-[#C67C4E]/15 text-[#F6F0E9] text-sm border border-[#C67C4E]/30">
                  Technical Lead, Software Development Section
                </span>
                <span className="px-4 py-1 rounded-full bg-[#C67C4E]/15 text-[#F6F0E9] text-sm border border-[#C67C4E]/30">
                  Volunteer, National Social Services
                </span>
                <span className="px-4 py-1 rounded-full bg-[#C67C4E]/15 text-[#F6F0E9] text-sm border border-[#C67C4E]/30">
                  Web Developer, Abhijaat Newsletter
                </span>
              </div>

              <div className="space-y-2">
                <p className="text-sm font-semibold text-[#F6F0E9]">
                  Core subjects:
                </p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {coepCoursework.map((course) => (
                    <li
                      key={course}
                      className="flex items-start gap-2 text-sm text-[#EAD9C8]/85"
                    >
                      <span className="mt-1 w-1.5 h-1.5 rounded-full bg-[#C67C4E] flex-shrink-0" />
                      <span>{course}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
