import { registerSchema } from '@/validations/auth.validation'
import { registerService } from '@/services/auth.service'
import { loginSchema } from '@/validations/auth.validation'
import { loginService } from '@/services/auth.service'
import {createToken} from "@/lib/jwt"
import {cookies} from "next/headers"


export async function registerController(request){
    try{
        const data = await request.json();
        const validation = registerSchema.safeParse(data);
        if(!validation.success){
            return Response.json({
                success: false,
                message: "Registration failed!"
            },{
                status: 400
            });
        }
        const result = await registerService(validation.data);
        const token = await createToken({
            name:result.name,
            email:result.email
        });

        return Response.json({
            success: true,
            message: "Registration Successful!",
            data: result,
            token
        });
        
    }catch(error){
        // console.error("REGISTRATION ERROR:", error);
        return Response.json({
            success: false,
            message: error.message
        },{
            status: 400
        });
    }
}

export async function loginController(request){
    try{
        const data = await request.json();
        const validation =  loginSchema.safeParse(data);
        if(!validation.success){
            return Response.json({
                success:false,
                message: "Invalid request data!"
            },{
                status: 400
            });
        }
        const result = await loginService(validation.data);

        //Generate the JWT using user details returned by the login service
        const token = await createToken({
            name:result.name,
            email:result.email,
        });
        
        //Store the jwt int the httpOnly cookie
        const cookieStore = await cookies();
        cookieStore.set("token",token,{
            httpOnly: true,
            path:"/", //Available in all routes in your app
            maxAge: 60*60 // expires in 1hour
        });

        return Response.json({
            success:true,
            message: "Logged in successfully!",
            data: result
        });

    }catch(error){
        return Response.json({
            success: false,
            message: error.message
        },{
            status: 500
        });
    }
}

export async function logoutController(){
    const cookieStore = await cookies();
    cookieStore.delete("token");

    return Response.json({
        success: true,
        message: "Logged out and cookie cleared",
    });
}