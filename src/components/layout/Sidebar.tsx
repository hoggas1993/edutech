"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  Users,
  GraduationCap,
  BookOpen,
  Calendar,
  CheckSquare,
  FileText,
  CreditCard,
  Settings,
  ShieldCheck,
  School as SchoolIcon
} from 'lucide-react';
import { cn } from '@/lib/utils';

const navigation = [
  { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard, roles: ['super_admin', 'school_admin', 'teacher', 'student', 'parent'] },
  { name: 'Schools', href: '/super-admin/schools', icon: SchoolIcon, roles: ['super_admin'] },
  { name: 'User Management', href: '/admin/users', icon: Users, roles: ['school_admin'] },
  { name: 'Teachers', href: '/admin/teachers', icon: GraduationCap, roles: ['school_admin'] },
  { name: 'Students', href: '/dashboard/students', icon: Users, roles: ['school_admin', 'teacher'] },
  { name: 'Classes', href: '/dashboard/classes', icon: BookOpen, roles: ['school_admin', 'teacher'] },
  { name: 'Attendance', href: '/teacher/attendance', icon: CheckSquare, roles: ['teacher', 'school_admin'] },
  { name: 'Grades', href: '/dashboard/grades', icon: FileText, roles: ['teacher', 'school_admin', 'student', 'parent'] },
  { name: 'Schedule', href: '/dashboard/schedule', icon: Calendar, roles: ['teacher', 'student', 'parent'] },
  { name: 'Finance', href: '/dashboard/finance', icon: CreditCard, roles: ['school_admin', 'parent'] },
  { name: 'Documents', href: '/dashboard/documents', icon: FileText, roles: ['school_admin', 'teacher', 'student', 'parent'] },
  { name: 'Settings', href: '/dashboard/settings', icon: Settings, roles: ['super_admin', 'school_admin'] },
];

export function Sidebar() {
  const pathname = usePathname();
  const userRole = 'school_admin'; // Mock role

  const filteredNavigation = navigation.filter(item => item.roles.includes(userRole));

  return (
    <div className="flex h-full w-64 flex-col bg-slate-900 text-white">
      <div className="flex h-16 items-center px-6">
        <GraduationCap className="h-8 w-8 text-blue-400" />
        <span className="ml-3 text-xl font-bold">EduManage</span>
      </div>
      <nav className="flex-1 space-y-1 px-3 py-4">
        {filteredNavigation.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                "group flex items-center rounded-md px-3 py-2 text-sm font-medium transition-colors",
                isActive
                  ? "bg-slate-800 text-white"
                  : "text-slate-400 hover:bg-slate-800 hover:text-white"
              )}
            >
              <item.icon className={cn(
                "mr-3 h-5 w-5",
                isActive ? "text-blue-400" : "text-slate-400 group-hover:text-blue-400"
              )} />
              {item.name}
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
