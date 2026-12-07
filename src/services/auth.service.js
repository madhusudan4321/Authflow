import { connectDb } from '@/lib/db'
import bcrypt from "bcryptjs"
import { findUserByEmail, createUser } from "@/repositories/user.repository"

export async function registerService(data){
    await connectDb();
    
    const {name, email, password } = data;
    const emailexist = await findUserByEmail(email);

    if(emailexist){
        throw new Error("User already exist!");
    }

    const hashedpassword = await bcrypt.hash(password,10);

    const user = await createUser({
        name,
        email,
        password: hashedpassword
    });
    return {
        name: user.name,
        email: user.email
    }
}
