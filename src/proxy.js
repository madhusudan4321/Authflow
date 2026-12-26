import { NextResponse } from "next/server"
import { verifyToken } from "@lib/jwt";

export async function proxy(request){
    //1.Read the cookie from the incoming request
    const token = request.cookies.get("token")?.value;

    //2.Verify the jwt inside the cookie
    const user = token ? await verifyToken(token):null;

    //3.Block unauthenticated requests
    if(!user){
        //For API routes, return a 401 JSON error
        if(request.nextUrl.pathname.startsWith("/api/")){
            return NextResponse.json(
                { success: false, message: "Unautharized" },
                { status:401 }
            );
        }
        //For frontend pages (like/ dashboard), redirect to /login
        return NextResponse.redirect(new URL("/login",request.url));
    }
    //4. If Token is valid - allow the request to continue!
    return NextResponse.next();

}

export const config = {
    matcher: ["/dashboard/:path*","/profile/:path*","/api/profile/:path*"]
};