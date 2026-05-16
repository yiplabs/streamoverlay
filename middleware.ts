import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const isLogin = request.nextUrl.pathname === '/admin/login';
  const hasAuth = request.cookies.get('admin_auth')?.value === 'true';

  if (!isLogin && !hasAuth) {
    return NextResponse.redirect(new URL('/admin/login', request.url));
  }
  return NextResponse.next();
}

export const config = {
  matcher: ['/admin/:path*'],
};
