import { registerSchema } from '@/validations/auth.validation'
import { registerService } from '@/services/auth.service'
import { loginSchema } from '@/validations/auth.validation'
import { loginService } from '@/services/auth.service'
import {createToken} from "@/lib/jwt"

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
        return Response.json({
            success: true,
            message: "Registration Successful!",
            data: result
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
        
        return Response.json({
            success:true,
            message: "Logged in successfully!",
            data: result,
            token,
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