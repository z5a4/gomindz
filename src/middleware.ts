import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { verifyJWT } from '@/lib/auth';

export async function middleware(request: NextRequest) {
  const token = request.cookies.get('auth_token')?.value;
  const isAuthPage = request.nextUrl.pathname.startsWith('/login');
  
  // If user is on the login page but already has a valid token, redirect to dashboard
  if (isAuthPage) {
    if (token) {
      const payload = await verifyJWT(token);
      if (payload) {
        return NextResponse.redirect(new URL('/projects', request.url));
      }
    }
    return NextResponse.next();
  }

  // If user has no token and tries to access a protected route, redirect to login
  if (!token) {
    return NextResponse.redirect(new URL('/login', request.url));
  }

  // Verify the token is mathematically valid
  const payload = await verifyJWT(token);
  if (!payload) {
    const response = NextResponse.redirect(new URL('/login', request.url));
    response.cookies.delete('auth_token'); // Clear invalid token
    return response;
  }

  return NextResponse.next();
}

export const config = {
  // Protect all routes under /projects, /profile, and the /login page
  matcher: ['/projects/:path*', '/profile/:path*', '/login']
};
