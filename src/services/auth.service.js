import { connectDB } from '@/lib/db'
import bcrypt from "bcryptjs"
import { findUserByEmail, createUser } from "@/repositories/user.repository"

export async function registerService(data){
    await connectDB();
    
    const {name, email, password } = data;
    const normalizedEmail = email.trim().toLowerCase();
    const emailexist = await findUserByEmail(normalizedEmail);

    if(emailexist){
        throw new Error("User already exist!");
    }

    const hashedpassword = await bcrypt.hash(password,10);

    const user = await createUser({
        name,
        email: normalizedEmail,
        password: hashedpassword
    });
    return {
        name: user.name,
        email: user.email
    }
}
