import { NextRequest, NextResponse } from 'next/server'
 
const refuseRegions = ["US"]


export default function middleware(request: NextRequest) {
  // Check if there is any supported locale in the pathname
  const country = request.headers.get('X-Vercel-IP-Country') ?? 'US';
  if (country && refuseRegions.includes(country)) {
    const requestHeaders = new Headers(request.headers);
    requestHeaders.set('refuse-region', '1');
     return NextResponse.next({
      request: {
        headers: requestHeaders
      }
     })
  }
}

export const config = {
  // Skip all paths that should not be internationalized. This example skips the
  // folders "api", "_next" and all files with an extension (e.g. favicon.ico)
  matcher: ['/((?!api|_next|refuse|.*\\..*).*)', '/']
};