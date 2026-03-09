import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Mock authentication logic
  const isLoggedIn = true;
  const userRole = 'school_admin' as string;

  if (pathname.startsWith('/dashboard') ||
      pathname.startsWith('/super-admin') ||
      pathname.startsWith('/admin') ||
      pathname.startsWith('/teacher')) {
    if (!isLoggedIn) {
      return NextResponse.redirect(new URL('/login', request.url));
    }
  }

  // RBAC logic
  if (pathname.startsWith('/super-admin') && userRole !== 'super_admin') {
    return NextResponse.redirect(new URL('/dashboard', request.url));
  }

  if (pathname.startsWith('/admin') && !['super_admin', 'school_admin'].includes(userRole)) {
    return NextResponse.redirect(new URL('/dashboard', request.url));
  }

  if (pathname.startsWith('/teacher') && userRole !== 'teacher') {
    return NextResponse.redirect(new URL('/dashboard', request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    '/dashboard/:path*',
    '/super-admin/:path*',
    '/admin/:path*',
    '/teacher/:path*',
  ],
};
