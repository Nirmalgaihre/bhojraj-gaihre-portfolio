import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, User, Wrench, Briefcase, Phone } from 'lucide-react';

export default function BottomNav() {
  const links = [
    { path: '/', name: 'Home', icon: LayoutDashboard },
    { path: '/projects', name: 'Projects', icon: Briefcase },
    { path: '/skills', name: 'Skills', icon: Wrench },
    { path: '/profile', name: 'Profile', icon: User },
    { path: '/contact', name: 'Contact', icon: Phone },
  ];

  return (
    <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 z-50 pb-safe">
      <div className="flex justify-around items-center h-16">
        {links.map((link) => (
          <NavLink
            key={link.path}
            to={link.path}
            className={({ isActive }) => `
              flex flex-col items-center justify-center w-full h-full space-y-1
              ${isActive 
                ? 'text-indigo-600 dark:text-indigo-400' 
                : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
              }
            `}
          >
            <link.icon size={20} strokeWidth={2} />
            <span className="text-[10px] font-medium">{link.name}</span>
          </NavLink>
        ))}
      </div>
    </div>
  );
}
