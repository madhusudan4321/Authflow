import { registerService } from "@/services/auth.service";

export async function registerController(request){
    try{
        const data = await request.json();//Deserialization-server side
        const result = await registerService(data);// data sent to service layer for business logic!

        //Serialization-server side
        return Response.json({
            success: true,
            message: "Registration successful!",
            data: result
        });
    }catch(error){
        return Response.json({
            success:false,
            message: error.message
        },{
            status: 400
        })
    }
}


export async function loginController(request){
    try{
        const data = await request.json();
        const result = await loginService(data);

        return Response.json({
            success: true,
            message: "logged in successfully!",
            data: result
        });
    }catch(error){
        return Response.json({
            success:false,
            message:"login failed!",
        },{
            status:400
        })
    }
}