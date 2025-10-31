"use client";

import { FollowerPointerCard } from "./ui/following-pointer";
import { motion, AnimatePresence } from "framer-motion";
import {
  IconBrandGithub,
  IconExternalLink,
  IconX,
  IconZoomIn,
} from "@tabler/icons-react";
import { useState, useEffect } from "react";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "./ui/pagination";

// ---- Pragati-style default projects ----
const DEFAULT_PROJECTS = [
  {
    title: "PhD Admissions Portal – COEP (MERN, Role-Based)",
    image: "/projects/phd-portal.png",
    description:
      "• Led a 5-member team to build a secure admissions workflow for faculty, admin, and applicants • Automated scrutiny, notifications, and multi-step doc verification, cutting committee effort by ~50% • Deployed on cloud VM (EC2-like) with hardened access",
    tech: ["React", "Node.js", "Express", "MongoDB", "RBAC"],
    github: "#",
    live: "#",
  },
  {
    title: "DynamoDB → Redshift Sync Pipeline (CCCIS, 2025 Internship)",
    image: "/projects/ddb-redshift.png",
    description:
      "• Built AWS Lambda (Spring Boot/Java) to consume DynamoDB Streams for real-time CDC • Added Python-based historical backfill for bulk tables • Tuned Redshift inserts + schema to reduce load time by 40%+",
    tech: ["Spring Boot", "AWS Lambda", "DynamoDB", "Redshift", "Python"],
    github: "#",
    live: "#",
  },
  {
    title: "B2B Commercial Cards – Auth Matching Service (Mastercard)",
    image: "/projects/mastercard-auth.png",
    description:
      "• Developed Spring Boot microservice to retrieve authorization data for commercial cards • Matched auth with posted transactions and emitted events over Kafka/Avro • Production monitoring via Splunk reduced recurring prod issues",
    tech: ["Spring Boot", "Kafka", "Avro", "Splunk", "PostgreSQL"],
    github: "#",
    live: "#",
  },
  {
    title: "Fashion Recommendation System (Skin Tone → Outfit)",
    image: "/projects/fashion-reco.png",
    description:
      "• Detected skin tone from uploaded images (OpenCV/Python) • Mapped tone → best clothing colors → outfit combinations • React frontend with animated cards + step-by-step flow",
    tech: ["React", "Python", "OpenCV", "Tailwind"],
    github: "#",
    live: "#",
  },
  {
    title: "pH Monitoring & LSTM-based Prediction Dashboard",
    image: "/projects/ph-lstm.png",
    description:
      "• Real-time pH slider → plot of actual vs. LSTM prediction • Trend classifier (Growing fast / Steady) without rule-based thresholds • FastAPI backend + React UI, MongoDB for history",
    tech: ["FastAPI", "React", "LSTM", "MongoDB", "Docker"],
    github: "#",
    live: "#",
  },
  {
    title: "Carbon / Coal Emission Calculator Portal",
    image: "/projects/carbon-calc.png",
    description:
      "• Built a sustainability-focused web app with carbon emission calculator + carbon credit tab • Mobile-first UI and modular pages for reporting • Good fit for gov/edu sustainability dashboards",
    tech: ["React", "Node.js", "MySQL", "Tailwind"],
    github: "#",
    live: "#",
  },
  {
    title: "CirQuip – Intra-College Networking App",
    image: "/projects/cirquip.png",
    description:
      "• Engineered mobile app (sign-in, sign-up, product listing, navigation) for 500+ students in 2 weeks • React Native-style navigation + clean auth UX • Designed to boost intra-college sharing",
    tech: ["React Native", "Auth", "UI/UX"],
    github: "#",
    live: "#",
  },
];

// ------------------------------------------------------------------
// Image Modal Component
// ------------------------------------------------------------------
const ImageModal = ({ isOpen, onClose, imageSrc, projectTitle }) => {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";

      const handleEscape = (e) => {
        if (e.key === "Escape") onClose();
      };

      document.addEventListener("keydown", handleEscape);
      return () => {
        document.removeEventListener("keydown", handleEscape);
      };
    } else {
      document.body.style.overflow = "unset";
    }

    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-[99999] overflow-hidden"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      >
        {/* Backdrop */}
        <div className="absolute inset-0 bg-black/90 backdrop-blur-md cursor-pointer" />

        {/* Close Button */}
        <motion.button
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          onClick={(e) => {
            e.stopPropagation();
            onClose();
          }}
          className="absolute top-8 right-8 z-10 flex items-center justify-center w-14 h-14 bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700 rounded-full text-white transition-all duration-300 hover:scale-110 shadow-2xl"
        >
          <IconX size={28} />
        </motion.button>

        {/* Image */}
        <div className="absolute inset-0 flex items-center justify-center p-12 pointer-events-none">
          <motion.img
            initial={{ scale: 0.3, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.3, opacity: 0 }}
            transition={{
              type: "spring",
              stiffness: 200,
              damping: 25,
              duration: 0.6,
            }}
            src={imageSrc}
            alt={projectTitle}
            className="max-w-[75vw] max-h-[75vh] object-contain rounded-lg shadow-2xl border border-orange-500/20 pointer-events-none"
          />
        </div>

        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 50 }}
          transition={{ delay: 0.3 }}
          className="absolute bottom-8 left-8 z-10"
        >
          <div className="bg-gradient-to-r from-orange-500/90 to-red-600/90 backdrop-blur-sm px-6 py-3 rounded-xl shadow-xl border border-orange-400/30">
            <h3 className="text-white text-xl font-bold">{projectTitle}</h3>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

// ------------------------------------------------------------------
// Single Project Card
// ------------------------------------------------------------------
const ProjectCard = ({ project, getTechIconAndColor, onImageClick }) => {
  const TitleComponent = ({ title, avatar }) => (
    <div className="flex items-center space-x-2">
      <div className="w-6 h-6 rounded-full bg-gradient-to-r from-[#C67C4E] to-[#8D5A3A] flex items-center justify-center">
        <span className="text-white text-xs font-bold">{title.charAt(0)}</span>
      </div>
      <p className="text-white font-medium">{title}</p>
    </div>
  );

  return (
    <div className="w-full h-full">
      <FollowerPointerCard
        title={
          <TitleComponent
            title={project.title.split(" ")[0]}
            avatar={project.image}
          />
        }
      >
        <motion.div
          className="group relative h-full overflow-hidden rounded-xl sm:rounded-2xl border border-[#ffffff0d] bg-gradient-to-br from-[#1F1A17]/60 to-[#2A231F]/40 backdrop-blur-md transition duration-300 hover:shadow-2xl hover:shadow-[#C67C4E]/25 hover:border-[#C67C4E]/50 flex flex-col"
          whileHover={{ y: -4 }}
          transition={{ type: "spring", stiffness: 300, damping: 25 }}
        >
          {/* top image */}
          <div
            className="relative aspect-[16/10] w-full overflow-hidden bg-[#2A231F] cursor-pointer"
            onClick={() => onImageClick(project.image, project.title)}
          >
            <img
              src={project.image}
              alt={project.title}
              className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />

            {/* expand icon */}
            <div className="absolute top-3 right-3 z-10">
              <div className="flex items-center justify-center w-8 h-8 bg-black/50 hover:bg-[#C67C4E]/80 rounded-full text-white transition-all duration-300 border border-white/10">
                <IconZoomIn size={16} />
              </div>
            </div>
          </div>

          {/* body */}
          <div className="p-6 flex flex-col flex-1">
            {/* title */}
            <h2 className="mb-3 text-lg sm:text-xl font-bold text-[#F6F0E9] group-hover:text-[#E4B38C] transition-colors duration-300">
              {project.title}
            </h2>

            {/* desc */}
            <div className="mb-4 text-sm text-[#EAD9C8]/80 leading-relaxed flex-1">
              <div className="space-y-2">
                {project.description
                  .split("•")
                  .filter((item) => item.trim())
                  .slice(0, 3) // keep it tighter so all cards match
                  .map((item, i) => (
                    <div key={i} className="flex items-start gap-2">
                      <div className="w-1 h-1 bg-[#C67C4E] rounded-full mt-2 flex-shrink-0" />
                      <span className="line-clamp-2">{item.trim()}</span>
                    </div>
                  ))}
              </div>
            </div>

            {/* tech */}
            <div className="mb-5 flex flex-wrap gap-2">
              {project.tech.map((tech, techIndex) => {
                const { icon: Icon, color } = getTechIconAndColor(tech);
                return (
                  <motion.div
                    key={techIndex}
                    className="flex items-center gap-1 px-2 py-1 bg-[#2C2521]/60 rounded-full border border-[#E4B38C]/5"
                    whileHover={{ scale: 1.03 }}
                  >
                    {Icon ? (
                      <Icon size={14} className={color} />
                    ) : null}
                    <span className="text-[#F6F0E9] text-xs font-medium">
                      {tech}
                    </span>
                  </motion.div>
                );
              })}
            </div>

            {/* actions - pinned to bottom */}
            <div className="mt-auto flex gap-2">
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1 rounded-xl bg-[#2C2521]/70 hover:bg-[#C67C4E] px-4 py-2 text-xs font-medium text-[#F6F0E9] transition-all duration-300 border border-[#C67C4E]/20"
              >
                <IconBrandGithub size={14} />
                Code/Live
              </a>
              {/* no live demo button */}
            </div>
          </div>
        </motion.div>
      </FollowerPointerCard>
    </div>
  );
};


// ------------------------------------------------------------------
// Main component
// ------------------------------------------------------------------
export function ProjectFollowingPointer({
  projects = DEFAULT_PROJECTS,
  getTechIconAndColor = (tech) => ({
    icon: ({ size = 14, className = "" }) => (
      <span style={{ fontSize: size }} className={className}>
        ●
      </span>
    ),
    color: "text-orange-300",
  }),
}) {
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedImage, setSelectedImage] = useState(null);
  const [selectedTitle, setSelectedTitle] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const projectsPerPage = 3;

  const totalPages = Math.ceil(projects.length / projectsPerPage);
  const startIndex = (currentPage - 1) * projectsPerPage;
  const endIndex = startIndex + projectsPerPage;
  const currentProjects = projects.slice(startIndex, endIndex);

  const handlePageChange = (page) => {
    setCurrentPage(page);
    const projectsSection = document.getElementById("projects-section");
    if (projectsSection) {
      projectsSection.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleImageClick = (imageSrc, projectTitle) => {
    setSelectedImage(imageSrc);
    setSelectedTitle(projectTitle);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedImage(null);
    setSelectedTitle("");
  };

  return (
    <motion.div
      className="w-full"
      id="projects-section"
      initial={{ opacity: 0, y: 100 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      viewport={{ once: true, margin: "-100px" }}
    >
      {/* Stats */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        viewport={{ once: true }}
        className="text-center mb-8"
      >
        <p className="text-gray-400 text-sm">
          Showing {startIndex + 1}-{Math.min(endIndex, projects.length)} of{" "}
          {projects.length} projects
        </p>
      </motion.div>

      {/* Grid */}
      <motion.div
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 max-w-7xl mx-auto min-h-[400px] sm:min-h-[520px] px-4 sm:px-0"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.4, delay: 0.4 }}
        viewport={{ once: true }}
      >
        {currentProjects.map((project, index) => (
          <motion.div
            key={`${currentPage}-${index}`}
            initial={{ opacity: 0, y: 80, scale: 0.8, rotateX: 15 }}
            whileInView={{ opacity: 1, y: 0, scale: 1, rotateX: 0 }}
            animate={{ opacity: 1, y: 0, scale: 1, rotateX: 0 }}
            exit={{ opacity: 0, y: -50, scale: 0.9 }}
            transition={{
              duration: 0.6,
              delay: index * 0.15,
              ease: "easeOut",
              type: "spring",
              stiffness: 100,
              damping: 15,
            }}
            viewport={{ once: true }}
            whileHover={{
              y: -5,
              scale: 1.02,
              transition: { duration: 0.2 },
            }}
          >
            <ProjectCard
              project={project}
              getTechIconAndColor={getTechIconAndColor}
              onImageClick={handleImageClick}
            />
          </motion.div>
        ))}
      </motion.div>

      {/* Pagination */}
      {totalPages > 1 && (
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-12 mb-8"
        >
          <Pagination className="justify-center">
            <PaginationContent>
              <PaginationItem>
                <PaginationPrevious
                  onClick={() =>
                    currentPage > 1 && handlePageChange(currentPage - 1)
                  }
                  className={`cursor-pointer transition-all duration-300 ${
                    currentPage === 1
                      ? "opacity-50 cursor-not-allowed text-gray-500"
                      : "hover:bg-orange-500/20 hover:text-orange-400 hover:border-orange-500/50 text-gray-300"
                  }`}
                />
              </PaginationItem>

              {[...Array(totalPages)].map((_, index) => {
                const pageNumber = index + 1;
                return (
                  <PaginationItem key={pageNumber}>
                    <PaginationLink
                      onClick={() => handlePageChange(pageNumber)}
                      isActive={currentPage === pageNumber}
                      className={`cursor-pointer transition-all duration-300 ${
                        currentPage === pageNumber
                          ? "bg-gradient-to-r from-orange-500 to-red-600 text-white border-orange-500 shadow-lg shadow-orange-500/25"
                          : "hover:bg-orange-500/20 hover:text-orange-400 hover:border-orange-500/50 text-gray-300 border-gray-600"
                      }`}
                    >
                      {pageNumber}
                    </PaginationLink>
                  </PaginationItem>
                );
              })}

              <PaginationItem>
                <PaginationNext
                  onClick={() =>
                    currentPage < totalPages &&
                    handlePageChange(currentPage + 1)
                  }
                  className={`cursor-pointer transition-all duration-300 ${
                    currentPage === totalPages
                      ? "opacity-50 cursor-not-allowed text-gray-500"
                      : "hover:bg-orange-500/20 hover:text-orange-400 hover:border-orange-500/50 text-gray-300"
                  }`}
                />
              </PaginationItem>
            </PaginationContent>
          </Pagination>
        </motion.div>
      )}

      {/* Footer text */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.4 }}
        className="text-center mt-8"
      >
        <p className="text-gray-400 text-sm mb-4">
          Hover over any project card to see the following pointer effect
        </p>
        <div className="flex justify-center items-center gap-4">
          <div className="w-2 h-2 bg-orange-400 rounded-full animate-pulse"></div>
          <span className="text-gray-500 text-xs">Interactive Experience</span>
          <div className="w-2 h-2 bg-orange-400 rounded-full animate-pulse delay-75"></div>
        </div>
      </motion.div>

      {/* Modal */}
      <ImageModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        imageSrc={selectedImage}
        projectTitle={selectedTitle}
      />
    </motion.div>
  );
}
