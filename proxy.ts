// import { NextRequest, NextResponse } from "next/server";
// import { getSessionCookie } from "better-auth/cookies";

// export async function proxy(request: NextRequest) {
//   // Fast cookie-only check (recommended for Convex + Better Auth)
//   // This avoids blocking requests with expensive database calls
//   const sessionCookie = getSessionCookie(request);

//   // If no session cookie, redirect to sign-in
//   if (!sessionCookie) {
//     return NextResponse.redirect(new URL("/auth", request.url));
//   }

//   return NextResponse.next();
// }

// export const config = {
//   matcher: ["/home/:path*", "/protected/:path*"],
// };
// proxy.ts
import { NextRequest, NextResponse } from "next/server";
import { getSessionCookie } from "better-auth/cookies";

export async function proxy(request: NextRequest) {
  const sessionCookie = getSessionCookie(request);
  const pathname = request.nextUrl.pathname;

  // If user is authenticated and tries to access /auth routes, redirect to /home
  if (pathname.startsWith("/auth") && sessionCookie) {
    return NextResponse.redirect(new URL("/home", request.url));
  }

  // If user is NOT authenticated and tries to access protected routes, redirect to /auth
  if (pathname.startsWith("/dashboard") && !sessionCookie) {
    return NextResponse.redirect(new URL("/auth", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/auth/:path*", "/home/:path*", "/protected/:path*"], // Match both auth and protected routes
};
