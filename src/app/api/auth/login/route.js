import { loginController } from "@/controllers/auth.controller"

export async function GET(request){
    return loginController(request);
}