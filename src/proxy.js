import { NextResponse } from "next/server";
import { getSession } from "@/lib/session";

export async function proxy(request){
    const sessionId = request.headers.get("x-session-id");
    const user = sessionId?getSession(sessionId):null;

    if(!user){
        return NextResponse.json(
            {success:false, message:"Unautharized"},
            {status:401}
        );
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
    matcher: ["/api/session-profile/:path*"],
};