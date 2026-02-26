import React from 'react';
import { motion } from 'motion/react';

const skills = [
  { name: 'Surveying', level: 90, category: 'Engineering' },
  { name: 'Structural Analysis', level: 85, category: 'Engineering' },
  { name: 'AutoCAD', level: 95, category: 'Software' },
  { name: 'Fluid Mechanics', level: 75, category: 'Engineering' },
  { name: 'Soil Mechanics', level: 70, category: 'Engineering' },
  { name: 'MS Excel', level: 95, category: 'Software' },
  { name: 'SAP 2000', level: 65, category: 'Software' },
];

export default function Skills() {
  return (
    <div className="space-y-8">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">Technical Skills</h1>
        <p className="text-slate-500 dark:text-slate-400 mb-8">My proficiency in engineering tools and methodologies.</p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {skills.map((skill, index) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm"
            >
              <div className="flex justify-between items-end mb-2">
                <div>
                  <h3 className="font-bold text-lg text-slate-900 dark:text-white">{skill.name}</h3>
                  <span className="text-xs font-medium px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-700 text-slate-500 dark:text-slate-400 uppercase tracking-wide">
                    {skill.category}
                  </span>
                </div>
                <span className="text-2xl font-bold text-indigo-600 dark:text-indigo-400">{skill.level}%</span>
              </div>
              
              <div className="h-3 w-full bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${skill.level}%` }}
                  transition={{ duration: 1, delay: 0.5 + index * 0.1, ease: "easeOut" }}
                  className={`h-full rounded-full ${
                    skill.level >= 90 ? 'bg-green-500' :
                    skill.level >= 75 ? 'bg-indigo-500' :
                    skill.level >= 60 ? 'bg-yellow-500' : 'bg-red-500'
                  }`}
                />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Additional Skills Tags */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="mt-12 bg-indigo-600 rounded-2xl p-8 text-white relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-5 rounded-full -mr-16 -mt-16 blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-black opacity-10 rounded-full -ml-16 -mb-16 blur-2xl"></div>
          
          <h3 className="text-2xl font-bold mb-6 relative z-10">Other Competencies</h3>
          <div className="flex flex-wrap gap-3 relative z-10">
            {[
              'Project Management', 'Site Supervision', 'Cost Estimation', 
              'Technical Report Writing', 'Team Leadership', 'Public Speaking',
              'Financial Analysis', 'Investment Strategy'
            ].map((tag) => (
              <span key={tag} className="px-4 py-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg text-sm font-medium hover:bg-white/20 transition-colors cursor-default">
                {tag}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
