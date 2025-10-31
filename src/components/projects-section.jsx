"use client";

import { motion } from "framer-motion";
import { ProjectFollowingPointer } from "@/components/ProjectFollowingPointer";
import { Highlighter } from "@/components/ui/highlighter";


const DEFAULT_PROJECTS = [
  {
    title: "Scalable Cloud-Native Infra",
    image: "/projects/cloud.png", // put your screenshot here
    description:
      "• Built a CI/CD pipeline with GitHub Actions + Packer + Terraform for repeatable AWS infra.\n" +
      "• Deployed ALB + ASG + secure EC2 AMIs (with CloudWatch agent baked in) for fault-tolerant apps.\n" +
      "• Routed traffic via Route 53 and monitored system metrics/logs for prod-like observability.",
    tech: ["AWS", "Terraform", "Packer", "GitHub Actions"],
    github: "https://github.com/orgs/CSYE-Cloud-Pragati/repositories",
  },
  {
    title: "PhD Admissions Portal (COEP)",
    image: "/projects/phd.png",
    description:
      "• MERN portal to intake PhD applicants, store documents, and give role-specific views.\n" +
      "• Cut admission committee effort by adding multi-step scrutiny + notifications.\n" +
      "• Deployed on cloud VM (EC2) with env-based config and secure access.",
    tech: ["React", "Node.js", "MongoDB", "Express", "EC2"],
    github: "https://github.com/NikitaTipule/PhD-website",
  },
  {
    title: "CirQuip – Intra-college Networking App",
    image: "/projects/cirquip.jpg",
    description:
      "• Cross-platform app for students to sell/share study material, events, and products.\n" +
      "• Built sign-in, sign-up, and product listing UIs; implemented app navigation.\n" +
      "• Reached 500+ downloads in 2 weeks on Play Store / App Store.",
    tech: ["React Native", "JavaScript", "UI/UX"],
    github: "https://www.youtube.com/@cirquipmedia6057/videos",
  },
  {
    id: "anpr",
    title: "Automatic Number Plate Detection System",
    image: "/projects/anprs.png",
    description:
      "• Trained a custom plate detector on curated images; achieved ~99.5% precision, ~98.8% recall (dataset-level)\n" +
      "• OCR pipeline to convert plate region - text for parking/tolling/law-enforcement use.",
    tech: ["Python", "OpenCV", "Flask", "React", "YOLO/Custom", "ML"],
    github: "https://link.springer.com/chapter/10.1007/978-981-97-3292-0_21",
  },
  {
    title: "Elderly Health Care System",
    image: "/projects/elderlyHealthCareSystem.png",
    description:
      "• Desktop app in Java Swing to manage elderly profiles, caretakers, and health encounters.\n" +
      "• Implemented validations (age, SSN, address, phone) + role-based access for different users.\n" +
      "• Designed to be extended for fall detection / vitals monitoring modules.",
    tech: ["Java", "Swing", "OOP", "MySQL"],
    github: "#",
  },
  {
    title: "Urban Logistics & Delivery System",
    image: "/projects/urban.png",
    description:
      "• Web app to simulate smart delivery flows, riders, and order assignment in urban settings.\n" +
      "• Modeled customers, hubs, vehicles, and trip status — useful for last-mile / city logistics.\n" +
      "• Built as part of coursework; can be extended with mapping / route-optimization.",
    tech: ["MERN", "MySQL", "REST"],
    github: "https://github.com/PragatiAN1109/UrbanSmartLogisticsAndDeliverySystem",
  },
];

export default function ProjectsSection({
  projects = [],
  getTechIconAndColor,
}) {
  // if parent didn't pass anything, use our defaults
  const finalProjects = projects.length ? projects : DEFAULT_PROJECTS;

  return (
    <section id="projects" className="py-20 px-4 relative overflow-hidden">
      {/* Coffee-ish background */}
      <div
        className="absolute inset-0"
        style={{
          background: `
            radial-gradient(circle at 15% 20%, rgba(198,124,78,0.12), transparent 45%),
            radial-gradient(circle at 80% 10%, rgba(246,240,233,0.05), transparent 50%),
            linear-gradient(135deg, #1F1A17 0%, #2A231F 40%, #1F1A17 100%)
          `,
        }}
      />
      {/* subtle top fade */}
      <div className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 w-[40rem] h-[40rem] bg-[radial-gradient(circle,rgba(246,240,233,0.08),transparent_70%)] blur-3xl" />

      <div className="container mx-auto max-w-7xl relative z-10">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-[#F6F0E9] mb-6">
            Interactive{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#C67C4E] via-[#E4B38C] to-[#F6F0E9]">
              Project Showcase
            </span>
          </h2>
          <p className="text-[#EAD9C8]/90 text-lg max-w-2xl mx-auto mb-4">
            Explore my{" "}
            <Highlighter action="underline" color="#C67C4E">
              portfolio projects
            </Highlighter>{" "}
            - cloud, full stack, and data.
          </p>
          <div className="w-20 h-1 bg-gradient-to-r from-[#C67C4E] to-[#F6F0E9] mx-auto mt-6 rounded-full" />
        </motion.div>

        {/* Actual projects */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
        >
          <ProjectFollowingPointer
            projects={finalProjects}
            getTechIconAndColor={getTechIconAndColor}
          />
        </motion.div>
      </div>
    </section>
  );
}
