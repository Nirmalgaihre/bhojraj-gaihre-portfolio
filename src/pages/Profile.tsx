import React from 'react';
import { motion } from 'motion/react';
import { User, Calendar, BookOpen, Award, Heart, Map, Activity } from 'lucide-react';

export default function Profile() {
  return (
    <div className="space-y-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-6">My Profile</h1>
        
        {/* About Section */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white dark:bg-slate-800 rounded-2xl p-8 shadow-sm border border-slate-200 dark:border-slate-700 mb-8"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 rounded-lg">
              <User size={24} />
            </div>
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">About Me</h2>
          </div>
          <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-lg">
            I am a dedicated Civil Engineering student with a strong foundation in structural analysis, surveying, and construction management. 
            My academic journey has been complemented by hands-on field experience.
            I believe in the power of data—whether it's calculating load distributions for a bridge or analyzing structural integrity.
          </p>
        </motion.div>

        {/* Personal Info Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-sm border border-slate-200 dark:border-slate-700"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-lg">
                <BookOpen size={20} />
              </div>
              <h3 className="font-bold text-slate-900 dark:text-white">Education</h3>
            </div>
            <ul className="space-y-4">
              <li className="relative pl-6 border-l-2 border-slate-200 dark:border-slate-700">
                <div className="absolute -left-[5px] top-2 w-2 h-2 rounded-full bg-blue-500"></div>
                <h4 className="font-bold text-slate-900 dark:text-white">Diploma in Civil Engineering</h4>
                <p className="text-sm text-slate-500">Aandhikhola Polytechnic Institute</p>
                <p className="text-xs text-slate-400 mt-1">2021 - 2025</p>
              </li>
              <li className="relative pl-6 border-l-2 border-slate-200 dark:border-slate-700">
                <div className="absolute -left-[5px] top-2 w-2 h-2 rounded-full bg-slate-300 dark:bg-slate-600"></div>
                <h4 className="font-bold text-slate-900 dark:text-white">Secondary Education</h4>
                <p className="text-sm text-slate-500">Shree Laxmi Secondary School</p>
                <p className="text-xs text-slate-400 mt-1">2019 2021</p>
              </li>
            </ul>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-sm border border-slate-200 dark:border-slate-700"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 rounded-lg">
                <Calendar size={20} />
              </div>
              <h3 className="font-bold text-slate-900 dark:text-white">Personal Details</h3>
            </div>
            <div className="space-y-4">
              <div className="flex justify-between items-center py-2 border-b border-slate-100 dark:border-slate-700/50">
                <span className="text-slate-500 dark:text-slate-400 text-sm">Date of Birth</span>
                <span className="font-medium text-slate-900 dark:text-white">2005 AD</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-slate-100 dark:border-slate-700/50">
                <span className="text-slate-500 dark:text-slate-400 text-sm">Nationality</span>
                <span className="font-medium text-slate-900 dark:text-white">Nepali</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-slate-100 dark:border-slate-700/50">
                <span className="text-slate-500 dark:text-slate-400 text-sm">Languages</span>
                <span className="font-medium text-slate-900 dark:text-white">Nepali, English, Hindi</span>
              </div>
              <div className="flex justify-between items-center py-2">
                <span className="text-slate-500 dark:text-slate-400 text-sm">Availability</span>
                <span className="px-2 py-1 bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 text-xs font-bold rounded-full">Open for Internships</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Interests */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4">Interests & Hobbies</h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
            {[
              { name: 'Surveying', icon: Map, color: 'text-orange-500' },
              { name: 'Construction', icon: Activity, color: 'text-yellow-500' },
              { name: 'Travel', icon: Heart, color: 'text-red-500' },
              { name: 'Sports', icon: Award, color: 'text-blue-500' },
            ].map((interest, idx) => (
              <div key={idx} className="bg-white dark:bg-slate-800 p-4 rounded-xl border border-slate-200 dark:border-slate-700 flex flex-col items-center justify-center gap-2 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors cursor-default">
                <interest.icon className={interest.color} size={28} />
                <span className="font-medium text-slate-700 dark:text-slate-300 text-sm">{interest.name}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
