import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion'; // corrected import (was 'motion/react')
import { X, Calendar, CheckCircle2, Clock, Award } from 'lucide-react';

const projects = [
  {
    id: 1,
    title: 'College Topographic Survey',
    category: 'Field Work',
    date: 'Feb 2026',
    status: 'Completed',
    grade: 'A',
    image: 'https://i.ytimg.com/vi/6UE9U3K5jpg/maxresdefault.jpg', // Total station surveying on campus-like area
    description: 'A comprehensive topographic survey of the college campus covering 5 acres. Utilized Total Station and Auto Level instruments to map elevation points and existing structures.',
    details: [
      'Established 4 control points using closed traverse method.',
      'Generated detailed contour map with 0.5m interval.',
      'Identified all existing infrastructure including drainage and pathways.',
      'Prepared final CAD drawings and technical report.'
    ],
    tools: ['Total Station', 'Auto Level', 'AutoCAD', 'Prism Pole']
  },
  {
    id: 2,
    title: 'Mini Bridge Design Model',
    category: 'Structural Design',
    date: 'Nov 2025',
    status: 'Completed',
    grade: 'A-',
    image: 'https://frontend-assets.simscale.com/media/2018/02/Balsa-Wood-Bridge_768.jpg', // Classic balsa wood truss bridge model
    description: 'Designed and constructed a scaled model of a truss bridge using balsa wood. Tested for load-bearing capacity and structural integrity under point loads.',
    details: [
      'Calculated member forces using method of joints.',
      'Optimized truss geometry for maximum strength-to-weight ratio.',
      'Constructed physical model at 1:50 scale.',
      'Achieved load capacity of 25kg with model weight of 150g.'
    ],
    tools: ['Structural Analysis', 'Model Making', 'Load Testing']
  },
  {
    id: 3,
    title: 'Hydraulic Lab Analysis',
    category: 'Lab Work',
    date: 'Jan 2026',
    status: 'Completed',
    grade: 'A',
    image: 'https://i.ytimg.com/vi/v5gXfyViGIE/maxresdefault.jpg', // Clear hydraulic jump in open channel flume
    description: 'Experimental analysis of fluid flow characteristics in open channels. Verified Bernoulli\'s principle and studied hydraulic jump phenomena.',
    details: [
      'Conducted flow measurement using V-notch weir.',
      'Analyzed energy loss in pipe fittings.',
      'Documented hydraulic jump characteristics and energy dissipation.',
      'Correlated experimental data with theoretical values.'
    ],
    tools: ['Hydraulic Bench', 'Flow Meter', 'Data Analysis', 'Excel']
  },
  {
    id: 4,
    title: 'Residential Building Estimation',
    category: 'Estimation',
    date: 'Dec 2025',
    status: 'In Progress',
    grade: 'Pending',
    image: 'https://www.jadanconstructiongroup.com/uploads/blog/Untitled-11.png', // 2-story RCC residential building under construction (Nepal context)
    description: 'Detailed quantity takeoff and cost estimation for a 2-story residential building in Kathmandu. Includes material, labor, and overhead costs.',
    details: [
      'Prepared detailed measurement sheets from architectural drawings.',
      'Calculated quantities for earthwork, concrete, masonry, and finishing.',
      'Applied current district rates for cost analysis.',
      'Prepared abstract of cost and bill of quantities (BOQ).'
    ],
    tools: ['Excel', 'Estimation', 'Blueprints', 'Calculator']
  }
];

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<typeof projects[0] | null>(null);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">Projects & Field Work</h1>
        <p className="text-slate-500 dark:text-slate-400">
          A collection of my academic projects, lab reports, and field experiences.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project, index) => (
          <motion.div
            key={project.id}
            layoutId={`project-${project.id}`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            onClick={() => setSelectedProject(project)}
            className="group bg-white dark:bg-slate-800 rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-700 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer"
          >
            <div className="h-48 overflow-hidden relative">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute top-3 right-3 px-2 py-1 bg-black/50 backdrop-blur-md text-white text-xs font-medium rounded-lg border border-white/20">
                {project.category}
              </div>
            </div>
            <div className="p-5">
              <div className="flex justify-between items-start mb-2">
                <h3 className="font-bold text-lg text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                  {project.title}
                </h3>
              </div>
              <p className="text-sm text-slate-500 dark:text-slate-400 line-clamp-2 mb-4">
                {project.description}
              </p>
              <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 pt-4 border-t border-slate-100 dark:border-slate-700">
                <span className="flex items-center gap-1">
                  <Calendar size={14} /> {project.date}
                </span>
                <span
                  className={`flex items-center gap-1 font-medium ${
                    project.status === 'Completed' ? 'text-green-500' : 'text-orange-500'
                  }`}
                >
                  {project.status === 'Completed' ? <CheckCircle2 size={14} /> : <Clock size={14} />}
                  {project.status}
                </span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Project Details Modal */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />
            <motion.div
              layoutId={`project-${selectedProject.id}`}
              className="bg-white dark:bg-slate-900 w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl shadow-2xl relative z-10"
            >
              <div className="relative h-64 sm:h-80">
                <img
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedProject(null);
                  }}
                  className="absolute top-4 right-4 p-2 bg-black/50 hover:bg-black/70 text-white rounded-full backdrop-blur-md transition-colors"
                >
                  <X size={20} />
                </button>
                <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 to-transparent">
                  <span className="px-3 py-1 bg-indigo-600 text-white text-xs font-bold rounded-full mb-2 inline-block">
                    {selectedProject.category}
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-bold text-white">{selectedProject.title}</h2>
                </div>
              </div>

              <div className="p-6 sm:p-8 space-y-6">
                <div className="flex flex-wrap gap-4 text-sm text-slate-600 dark:text-slate-400">
                  <span className="flex items-center gap-2 bg-slate-100 dark:bg-slate-800 px-3 py-1.5 rounded-lg">
                    <Calendar size={16} /> {selectedProject.date}
                  </span>
                  <span className="flex items-center gap-2 bg-slate-100 dark:bg-slate-800 px-3 py-1.5 rounded-lg">
                    <Award size={16} /> Grade:{' '}
                    <span className="font-bold text-slate-900 dark:text-white">{selectedProject.grade}</span>
                  </span>
                </div>

                <div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">Overview</h3>
                  <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                    {selectedProject.description}
                  </p>
                </div>

                <div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
                    Key Activities & Outcomes
                  </h3>
                  <ul className="space-y-2">
                    {selectedProject.details.map((detail, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-slate-600 dark:text-slate-300">
                        <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-indigo-500 flex-shrink-0"></span>
                        {detail}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-3">
                    Tools & Technologies
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.tools.map((tool) => (
                      <span
                        key={tool}
                        className="px-3 py-1 bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 dark:text-indigo-300 text-sm font-medium rounded-lg border border-indigo-100 dark:border-indigo-800"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}