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

export async function loginService(data){
    await connectDB();
    const {email,password} = data;
    const normalizedEmail = email.trim().toLowerCase();
    const existinguser = await findUserByEmail(normalizedEmail);
    if(!existinguser){
        throw new Error("Invalid email!");
    }
    const isMatch = await bcrypt.compare(password,existinguser.password);
    if(!isMatch){
        throw new Error("Incorrect password!")
    }

    return{
        name: existinguser.name,
        email:existinguser.email
    }
}
