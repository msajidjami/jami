"use client";

import React, { useState, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Stars, Float, Sparkles } from "@react-three/drei";

// Keep general UI icons from lucide-react
import { Mail, Download, ExternalLink, Github } from "lucide-react";
// Import brand icons from the dedicated simple-icons package
import * as si from "simple-icons";

// Helper component to render simple-icons as React components
const SimpleIcon = ({ icon, size = 28 }: { icon: any; size?: number }) => (
  <svg
    role="img"
    viewBox="0 0 24 24"
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    fill="currentColor"
    dangerouslySetInnerHTML={{ __html: icon.svg }}
  />
);

// LinkedIn Icon as a fallback, using the simple-icons package
const LinkedinIcon = ({ size = 28 }) => (
  <SimpleIcon icon={si.siLinkedin} size={size} />
);

// ---------- 3D Cube Component ----------
function TechCube() {
  const meshRef = useRef<any>(null);
  useFrame(() => {
    if (meshRef.current) {
      meshRef.current.rotation.x += 0.003;
      meshRef.current.rotation.y += 0.005;
    }
  });
  return (
    <mesh ref={meshRef}>
      <boxGeometry args={[2.2, 2.2, 2.2]} />
      {[...Array(6)].map((_, i) => (
        <meshStandardMaterial
          key={i}
          color={["#3b82f6", "#8b5cf6", "#ec4899", "#06b6d4", "#10b981", "#f59e0b"][i]}
          metalness={0.8}
          roughness={0.2}
          emissive={["#1e3a8a", "#4c1d95", "#831843", "#164e63", "#064e3b", "#78350f"][i]}
          emissiveIntensity={0.3}
        />
      ))}
    </mesh>
  );
}

// ---------- 3D Scene ----------
function ThreeScene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 10], fov: 50 }}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        zIndex: 0,
      }}
    >
      <ambientLight intensity={0.4} />
      <pointLight position={[10, 10, 10]} intensity={1} />
      <Stars radius={400} depth={80} count={1500} factor={6} saturation={0} fade speed={0.5} />
      <Float speed={1.5} rotationIntensity={0.8} floatIntensity={1.5}>
        <TechCube />
      </Float>
      <Sparkles count={300} scale={[25, 25, 25]} size={0.6} speed={0.4} color="#60a5fa" />
      <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.3} />
    </Canvas>
  );
}

// ---------- Projects Data (your real projects) ----------
const projects = [
  {
    title: "Khulafa-e-Rashdeen Academy",
    titleAr: "أكاديمية الخلفاء الراشدين",
    desc: "Complete online Islamic madrasa platform with student management, live Zoom classes, progress tracking, and certificates.",
    descAr: "منصة مدرسة إسلامية كاملة عبر الإنترنت تشمل إدارة الطلاب، فصول Zoom مباشرة، تتبع التقدم، والشهادات.",
    link: "https://khulafa-e-rashdeen.com/",
    tech: ["Next.js", "TypeScript", "MongoDB", "Zoom API"],
    image: "https://images.unsplash.com/photo-1581091226033-d5c48150dbaa?w=800&auto=format",
  },
  {
    title: "Quran & Islamic",
    titleAr: "القرآن والإسلامي",
    desc: "Professional online Quran learning platform with Tajweed, certified teachers, interactive lessons, and progress tracking.",
    descAr: "منصة احترافية لتعليم القرآن الكريم مع التجويد، معلمين معتمدين، دروس تفاعلية، وتتبع التقدم.",
    link: "https://www.quranandislamic.com/",
    tech: ["Next.js", "Node.js", "Express", "MongoDB"],
    image: "https://images.unsplash.com/photo-1584551246679-258d6c2bd59f?w=800&auto=format",
  },
  {
    title: "Educational Social Platform",
    titleAr: "منصة التواصل التعليمي",
    desc: "A modern educational social network for teachers and students. Features include course sharing, discussion forums, real-time chat, and collaborative learning. (Under development)",
    descAr: "شبكة اجتماعية تعليمية حديثة للمعلمين والطلاب. تشمل مشاركة الدورات، منتديات النقاش، الدردشة الفورية، والتعلم التعاوني. (قيد التطوير)",
    link: "#",
    tech: ["Next.js", "TypeScript", "Socket.io", "PostgreSQL", "Prisma"],
    image: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=800&auto=format",
  },
];

// ---------- Skills Data ----------
const skillCategories = [
  {
    name: "Frontend",
    nameAr: "واجهة المستخدم",
    skills: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Framer Motion"],
  },
  {
    name: "Backend",
    nameAr: "الخلفية",
    skills: ["Node.js", "Express.js", "NestJS", "GraphQL", "REST API"],
  },
  {
    name: "Database",
    nameAr: "قواعد البيانات",
    skills: ["MongoDB", "PostgreSQL", "MySQL", "Prisma", "Mongoose"],
  },
  {
    name: "DevOps & Cloud",
    nameAr: "السحابة والتشغيل",
    skills: ["Docker", "AWS", "Vercel", "GitHub Actions", "Linux"],
  },
];

// ---------- Main Component ----------
export default function FullStackPortfolio() {
  const [lang, setLang] = useState<"en" | "ar">("en");
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: containerRef });
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.95]);

  const isEnglish = lang === "en";
  const t = (en: string, ar: string) => (isEnglish ? en : ar);

  // Replace with your actual profile image URL
  const finalProfilePic =
    "https://media.licdn.com/dms/image/v2/D4E03AQF5lZ-f5AQ-oQ/profile-displayphoto-shrink_800_800/0/171234567890?e=2147483647&v=beta&t=xyz";

  return (
    <>
      <ThreeScene />
      <div
        ref={containerRef}
        className="relative z-10 min-h-screen bg-black/40 backdrop-blur-sm text-white"
        dir={isEnglish ? "ltr" : "rtl"}
        style={{ transform: `scale(${scale.get()})` }}
      >
        {/* Navbar */}
        <nav className="fixed top-0 w-full z-50 bg-black/60 backdrop-blur-xl border-b border-white/10 py-4 px-6">
          <div className="max-w-7xl mx-auto flex justify-between items-center flex-wrap gap-4">
            <motion.h1
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 bg-clip-text text-transparent"
            >
              {t("M Sajid Jami", "م ساجد جامي")}
            </motion.h1>
            <div className="flex gap-3 items-center">
              <button
                onClick={() => setLang("en")}
                className={`px-4 py-2 rounded-full transition ${
                  lang === "en" ? "bg-white/20" : "hover:bg-white/10"
                }`}
              >
                English
              </button>
              <button
                onClick={() => setLang("ar")}
                className={`px-4 py-2 rounded-full transition ${
                  lang === "ar" ? "bg-white/20" : "hover:bg-white/10"
                }`}
              >
                العربية
              </button>
              <motion.a
                href="/cv.pdf"
                download
                whileHover={{ scale: 1.05 }}
                className="hidden md:flex items-center gap-2 bg-white text-black px-5 py-2 rounded-full font-semibold"
              >
                <Download size={18} /> {t("Download CV", "تحميل السيرة")}
              </motion.a>
            </div>
          </div>
        </nav>

        <main className="pt-32 pb-20 px-6 max-w-7xl mx-auto">
          {/* Hero Section */}
          <motion.section
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="min-h-[70vh] flex flex-col justify-center items-center text-center gap-6"
          >
            <motion.div
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 200 }}
              className="w-36 h-36 rounded-full overflow-hidden border-4 border-white/30 shadow-2xl"
            >
              <img
                src={finalProfilePic}
                alt="M Sajid Jami"
                className="w-full h-full object-cover"
              />
            </motion.div>
            <h1 className="text-5xl md:text-7xl font-bold">
              {t("Hi, I'm", "مرحباً، أنا")}{" "}
              <span className="bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
                Sajid Jami
              </span>
            </h1>
            <h2 className="text-2xl md:text-3xl text-gray-300">
              {t("Full-Stack Developer", "مطور Full-Stack")}
            </h2>
            <p className="text-lg md:text-xl text-gray-400 max-w-3xl">
              {t(
                "I build modern, scalable web applications with 7+ years of experience. Specialized in EdTech, Islamic platforms, and real-time systems.",
                "أقوم ببناء تطبيقات ويب حديثة وقابلة للتوسع مع خبرة تزيد عن 7 سنوات. متخصص في منصات التعليم والتقنية الإسلامية والأنظمة الفورية."
              )}
            </p>
            <div className="flex gap-4 flex-wrap justify-center">
              <motion.a
                href="#projects"
                whileHover={{ scale: 1.05 }}
                className="bg-white/10 backdrop-blur border border-white/20 px-8 py-3 rounded-full font-semibold"
              >
                {t("View Projects", "مشاهدة المشاريع")}
              </motion.a>
              <motion.a
                href="#contact"
                whileHover={{ scale: 1.05 }}
                className="bg-gradient-to-r from-blue-600 to-purple-600 px-8 py-3 rounded-full font-semibold shadow-lg"
              >
                {t("Contact Me", "اتصل بي")}
              </motion.a>
            </div>
          </motion.section>

          {/* Skills Section */}
          <motion.section
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="py-24"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">
              {t("Tech Stack", "التقنيات")}
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {skillCategories.map((cat, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  whileHover={{ y: -5 }}
                  className="bg-white/5 backdrop-blur-md rounded-2xl p-6 border border-white/10"
                >
                  <h3 className="text-2xl font-bold mb-4 text-center bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                    {t(cat.name, cat.nameAr)}
                  </h3>
                  <div className="flex flex-wrap gap-2 justify-center">
                    {cat.skills.map((skill, i) => (
                      <span key={i} className="px-3 py-1 bg-white/10 rounded-full text-sm">
                        {skill}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.section>

          {/* Projects Section */}
          <motion.section
            id="projects"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="py-12"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">
              {t("Featured Projects", "المشاريع المميزة")}
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {projects.map((proj, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  whileHover={{ y: -10, scale: 1.02 }}
                  className="group bg-white/5 backdrop-blur-md rounded-3xl overflow-hidden border border-white/10"
                >
                  <div className="relative h-56 overflow-hidden">
                    <img
                      src={proj.image}
                      alt={proj.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                  </div>
                  <div className="p-6">
                    <h3 className="text-2xl font-bold mb-2">{t(proj.title, proj.titleAr)}</h3>
                    <p className="text-gray-300 mb-4 line-clamp-3">{t(proj.desc, proj.descAr)}</p>
                    <div className="flex flex-wrap gap-2 mb-5">
                      {proj.tech.map((t) => (
                        <span key={t} className="text-xs bg-white/10 px-3 py-1 rounded-full">
                          {t}
                        </span>
                      ))}
                    </div>
                    <a
                      href={proj.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-blue-400 hover:text-blue-300"
                    >
                      {t("Live Demo", "تجربة حية")} <ExternalLink size={16} />
                    </a>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.section>

          {/* Contact Section */}
          <motion.section
            id="contact"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="py-20 text-center"
          >
            <div className="bg-gradient-to-r from-blue-600/20 to-purple-600/20 rounded-3xl p-12 backdrop-blur-md border border-white/20">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                {t("Let's Work Together", "لنعمل معاً")}
              </h2>
              <p className="text-gray-300 max-w-2xl mx-auto mb-8">
                {t(
                  "I'm available for freelance, full-time positions, or technical consulting.",
                  "أنا متاح للعمل الحر، أو وظائف بدوام كامل، أو الاستشارات التقنية."
                )}
              </p>
              <div className="flex justify-center gap-6 flex-wrap">
                <motion.a
                  href="mailto:msajidjamio63@gmail.com"
                  whileHover={{ scale: 1.1 }}
                  className="bg-white/10 p-4 rounded-full hover:bg-white/20"
                >
                  <Mail size={28} />
                </motion.a>
                <motion.a
                  href="https://github.com/msajidjami"
                  target="_blank"
                  whileHover={{ scale: 1.1 }}
                  className="bg-white/10 p-4 rounded-full hover:bg-white/20"
                >
                  <Github size={28} />
                </motion.a>
                <motion.a
                  href="https://www.linkedin.com/in/m-sajid-jami-688008258/"
                  target="_blank"
                  whileHover={{ scale: 1.1 }}
                  className="bg-white/10 p-4 rounded-full hover:bg-white/20"
                >
                  <LinkedinIcon />
                </motion.a>
              </div>
              <div className="mt-8">
                <motion.a
                  href="/cv.pdf"
                  download
                  whileHover={{ scale: 1.05 }}
                  className="inline-flex items-center gap-2 bg-white text-black px-8 py-3 rounded-full font-semibold"
                >
                  <Download size={20} /> {t("Download CV", "تحميل السيرة الذاتية")}
                </motion.a>
              </div>
            </div>
          </motion.section>
        </main>

        <footer className="text-center py-8 border-t border-white/10 text-gray-400">
          <p>© 2025 M Sajid Jami. {t("All rights reserved.", "جميع الحقوق محفوظة.")}</p>
        </footer>
      </div>
    </>
  );
}