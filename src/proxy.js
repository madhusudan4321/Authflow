import { NextResponse } from "next/server";
import { getSession } from "@/lib/session";

export async function proxy(request){
    const sessionId = request.cookies.get("session_id")?.value;
    const user = sessionId?getSession(sessionId):null;

    if(!user){
        if(request.nextUrl.pathname.startsWith("/api/")){
                return NextResponse.json(
                {success:false, message:"Unautharized"},
                {status:401}
            );
        }
        return NextResponse.redirect(new URL("/login",request.url));
    }

    //forward user claims to your route/controller
    const requestHeaders = new Headers(request.headers);
    requestHeaders.set("x-user-name",user.name);
    requestHeaders.set("x-user-email",user.email);

    return NextResponse.next({
        request: {headers: requestHeaders},
    });

    //return NextResponse.next();
}

export const config = {
    matcher: ["/dashboard/:path*", "/profile/:path*", "/settings/:path*", "/api/profile/:path*"],
};