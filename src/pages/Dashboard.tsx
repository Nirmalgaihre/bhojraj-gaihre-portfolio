import React from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Briefcase,
  GraduationCap,
  MapPin,
  Mail,
  Phone,
  HardHat,
  LineChart
} from 'lucide-react';
import { Link } from 'react-router-dom';

// Updated stats with more engineering-relevant icons & values
const stats = [
  { label: 'Projects Completed', value: '5', icon: HardHat, color: 'text-blue-600', bg: 'bg-blue-50 dark:bg-blue-950/30' },
  { label: 'Field Survey Hours', value: '120+', icon: MapPin, color: 'text-amber-600', bg: 'bg-amber-50 dark:bg-amber-950/30' },
  { label: 'Technical Workshops', value: '3', icon: GraduationCap, color: 'text-violet-600', bg: 'bg-violet-50 dark:bg-violet-950/30' },
  { label: 'NEPSE Analyses', value: '18', icon: LineChart, color: 'text-emerald-600', bg: 'bg-emerald-50 dark:bg-emerald-950/30' },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.1 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { type: "spring", damping: 15 } }
};

export default function Dashboard() {
  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="min-h-screen bg-slate-50 dark:bg-slate-950 px-4 py-8 md:px-8 lg:px-12 space-y-10"
    >

      {/* Profile Card – cleaner, more professional */}
      <motion.section variants={itemVariants}>
        <div className="bg-white dark:bg-slate-900/80 backdrop-blur-sm 
                        rounded-2xl shadow-sm border border-slate-200/80 dark:border-slate-800/60 
                        p-6 md:p-8 lg:p-10 flex flex-col md:flex-row items-center md:items-start gap-8">
          <div className="relative shrink-0">
            <div className="w-28 h-28 md:w-36 md:h-36 rounded-2xl overflow-hidden ring-4 ring-indigo-100 dark:ring-indigo-950/40 bg-gradient-to-br from-indigo-500 to-violet-600 p-1.5">
              {/* Replaced emoji with real image */}
              <img
                src="https://nirmalgaihre.com.np/images/vision.jpg"
                alt="Bhojraj Gaihre - Civil Engineering Student"
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
            <div className="absolute -bottom-1 -right-1 w-10 h-10 bg-gradient-to-br from-green-400 to-emerald-500 rounded-full border-4 border-white dark:border-slate-900 shadow-md" />
          </div>
          <div className="flex-1 text-center md:text-left space-y-4">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white tracking-tight">
                Bhojraj Gaihre
              </h2>
              <p className="mt-1 text-lg font-medium text-indigo-600 dark:text-indigo-400">
                Civil Engineering Diploma Student
              </p>
            </div>

            <p className="text-slate-600 dark:text-slate-300 leading-relaxed max-w-3xl">
              Passionate about structural analysis, sustainable infrastructure, topographic surveying,
              and financial market analysis (NEPSE). Currently pursuing Diploma in Civil Engineering
              while exploring intersections between engineering precision and market dynamics.
            </p>

            <div className="flex flex-wrap justify-center md:justify-start gap-x-6 gap-y-2 pt-3 text-sm text-slate-500 dark:text-slate-400">
              <span className="flex items-center gap-1.5"><MapPin size={16} className="text-slate-400" /> Kathmandu, Nepal</span>
              <span className="flex items-center gap-1.5"><Mail size={16} className="text-slate-400" /> visiongaihre01@gmail.com</span>
              <span className="flex items-center gap-1.5"><Phone size={16} className="text-slate-400" /> +977 9849942480</span>
            </div>
          </div>
        </div>
      </motion.section>

      {/* Stats Grid – now 4 items, better spacing */}
      <motion.section variants={itemVariants} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            variants={itemVariants}
            className="bg-white dark:bg-slate-900/70 backdrop-blur-sm rounded-xl border border-slate-200/70 dark:border-slate-800/50 
                       p-6 shadow-sm hover:shadow-md transition-shadow duration-300 group"
          >
            <div className="flex items-center justify-between mb-5">
              <div className={`p-3.5 rounded-xl ${stat.bg}`}>
                <stat.icon size={26} className={stat.color} />
              </div>
              <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                Active
              </span>
            </div>
            <h3 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white tracking-tight mb-1">
              {stat.value}
            </h3>
            <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">{stat.label}</p>
          </motion.div>
        ))}
      </motion.section>

      {/* Latest Project – more visual hierarchy */}
      <motion.section variants={itemVariants}>
        <div className="bg-white dark:bg-slate-900/70 backdrop-blur-sm rounded-2xl border border-slate-200/70 dark:border-slate-800/50 
                        shadow-sm p-6 md:p-8">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-bold text-slate-900 dark:text-white">Latest Project Highlight</h3>
            <Link
              to="/projects"
              className="text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 
                         text-sm font-medium flex items-center gap-1.5 transition-colors"
            >
              All Projects <ArrowRight size={16} />
            </Link>
          </div>

          <div className="bg-slate-50/80 dark:bg-slate-800/40 rounded-xl p-6 border border-slate-100 dark:border-slate-700/50">
            <div className="flex flex-wrap justify-between items-start gap-4 mb-4">
              <span className="px-3 py-1 bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300 
                             text-xs font-semibold rounded-md uppercase tracking-wide">
                Topographic Survey
              </span>
              <span className="text-sm text-slate-500 dark:text-slate-400">February 2026</span>
            </div>

            <h4 className="text-lg font-bold text-slate-900 dark:text-white mb-2.5">
              College Campus Topographic Survey
            </h4>

            <p className="text-slate-600 dark:text-slate-300 mb-6 leading-relaxed">
              Full topographic survey of college premises using Total Station and Auto Level.
              Produced contour maps, 3D terrain models, and detailed site plans for future infrastructure planning.
            </p>

            <div className="space-y-2">
              <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-2.5 overflow-hidden">
                <div className="bg-gradient-to-r from-blue-500 to-indigo-500 h-2.5 rounded-full w-full" />
              </div>
              <div className="flex justify-between text-xs text-slate-500 dark:text-slate-400 font-medium">
                <span>Status: Completed</span>
                <span>100%</span>
              </div>
            </div>
          </div>
        </div>
      </motion.section>
    </motion.div>
  );
}