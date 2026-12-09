import { registerSchema } from '@/validations/auth.validation'
import { registerService } from '@/services/auth.service'

export default async function registerController(request){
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
        return Response.json({
            success: false,
            message: error.message
        },{
            status: 400
        });
    }
}