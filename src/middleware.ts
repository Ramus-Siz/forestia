import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  // Contourner la vérification d'authentification
  return NextResponse.next();
  
  /* Code original commenté
  const session = request.cookies.get('next-auth.session-token') || 
                 request.cookies.get('__Secure-next-auth.session-token');
  
  if (!session && request.nextUrl.pathname.startsWith('/admin')) {
    return NextResponse.redirect(new URL('/login', request.url));
  }
  
  return NextResponse.next();
  */
}

export const config = {
  matcher: ['/admin/:path*'],
};
