import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const adminSession = request.cookies.get('admin_session');
  
  if (request.nextUrl.pathname.startsWith('/dashboard')) {
    if (!adminSession) {
      return NextResponse.redirect(new URL('/login', request.url));
    }
  }

  // Redirect root to dashboard if logged in
  if (request.nextUrl.pathname === '/' && adminSession) {
    return NextResponse.redirect(new URL('/dashboard', request.url));
  }
  
  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)'],
};
