import { redirect } from 'next/navigation';

export default function Home() {
  // In a real app, check session and redirect accordingly
  redirect('/admin/dashboard');
}
