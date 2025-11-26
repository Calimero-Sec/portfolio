"use client";

import { useState } from "react";
import { DragOrderList } from "../lightswind/DragOrderList";
import { motion } from "framer-motion";

export const ProjectsSection = () => {
  const [projects] = useState([
    {
      id: 1,
      title: "E-Commerce Platform with Payment Integration",
      subtitle:
        "Built a full-stack e-commerce platform with Stripe payment integration, admin dashboard, and real-time inventory management for a Moroccan retail business...",
      date: "2024",
      link: "#",
      image:
        "https://images.pexels.com/photos/230544/pexels-photo-230544.jpeg",
    },
    {
      id: 2,
      title: "Restaurant Booking & Management App",
      subtitle:
        "Developed a mobile-responsive web app for restaurant reservations with QR code menu, online ordering, and table management system...",
      date: "2023",
      link: "#",
      image:
        "https://images.pexels.com/photos/1307698/pexels-photo-1307698.jpeg",
    },
    {
      id: 3,
      title: "FinTech Dashboard UI/UX Design",
      subtitle:
        "Designed and implemented a modern, intuitive dashboard for a financial services startup with data visualization and transaction tracking...",
      date: "2023",
      link: "#",
      image:
        "https://images.pexels.com/photos/590022/pexels-photo-590022.jpeg",
    },
    {
      id: 4,
      title: "SaaS Landing Page & Marketing Site",
      subtitle:
        "Created a high-converting landing page with animations, lead capture forms, and CMS integration for a B2B software company...",
      date: "2022",
      link: "#",
      image:
        "https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg",
    },
  ]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ when: "beforeChildren", staggerChildren: 0.1 }}
    >
      <section className="max-w-7xl mx-auto px-6 py-12">
        <motion.h2
          className="text-3xl font-bold text-foreground mb-8 text-center"
          initial={{ opacity: 0, y: 20, scale: 0.95 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          Projects
        </motion.h2>
        <DragOrderList items={projects} />
      </section>
    </motion.div>
  );
};
