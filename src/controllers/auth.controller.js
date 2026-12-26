import { registerSchema } from '@/validations/auth.validation'
import { registerService } from '@/services/auth.service'
import { loginSchema } from '@/validations/auth.validation'
import { loginService } from '@/services/auth.service'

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
        //create session
        const sessionId = createSession({
            name: result.name,
            email: result.email,
        });

        //Store only the sessionId inside an httpOnly cookie
        const cookieStore = await cookies();
        cookieStore.set("session_id",sessionId,{
            httpOnly: true,
            path: "/",
            maxAge: 60*60,
        });
        
        return Response.json({
            success:true,
            message: "Logged in successfully!",
            sessionId,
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
    const sessionId = cookieStore.get("session_id")?.value;

    if(sessionId){
        deleteSession(sessionId);
    }
    cookieStore.delete("session_id");

    return Response.json({
        success:true,
        message: "Session ended and cookie cleared!",
    });
}