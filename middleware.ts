import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(req: NextRequest) {
  // Only protect /playbook routes
  const isPlaybookRoute = req.nextUrl.pathname.startsWith('/playbook');
  if (!isPlaybookRoute) {
    return NextResponse.next();
  }

  // Check for the access cookie set by the email signup
  const hasAccess = req.cookies.get('nts_access')?.value === '1';

  if (!hasAccess) {
    const url = req.nextUrl.clone();
    url.pathname = '/';
    url.searchParams.set('gate', '1');
    return NextResponse.redirect(url);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/playbook/:path*'],
};
