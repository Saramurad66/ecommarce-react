import { getToken } from "next-auth/jwt";
import { NextRequest, NextResponse } from "next/server";

//gate between client & server
export async function proxy(request: NextRequest) {
  const protectedRoutes = ["/cart", "/wishlist", "/checkout", "/allorders"];
  const authRoutes = ["/login", "/register"];

  const myPath = request.nextUrl.pathname;
  const myToken = await getToken({
    req: request,
    secret: process.env.NEXTAUTH_SECRET,
    secureCookie: process.env.NODE_ENV === "production",
  });

  const token = myToken?.accessToken;

  if (!token && protectedRoutes.some((path) => myPath.startsWith(path))) {
    return NextResponse.redirect(new URL("/login", request.url));
  }
  if (token && authRoutes.some((path) => myPath.startsWith(path))) {
    return NextResponse.redirect(new URL("/", request.url));
  }
  return NextResponse.next();
}

export const config = {
  matcher: [
    "/about/:patn*",
    "/cart/:patn*",
    "/wishlist/:patn*",
    "/checkout/:patn*",
    "/allorders/:patn*",
    "/login",
    "/register",
  ],
};
