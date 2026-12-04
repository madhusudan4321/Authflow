import { registerService } from '@/services/auth.service'

export async function registerController(request){
    try{
        const data = await request.json();
        const result = await registerService(data);

        return Response.json({
            success: true,
            message: "Registration Successfull!",
            data: result
        });

    }catch(error){
        return Response.json({
            success: false,
            message: error.message
        },{
            status:400
        });
    }
}