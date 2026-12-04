import { connectDB } from '@/lib/db'
import { bcrypt } from bcryptjs
import { findUserByEmail, createUser } from "@/repositories/user.repository"

export async function registrationService(data){
    await connectDB();
    
    const {username, email, password } = data;
    const emailexist = await findUserByEmail(email);

    if(emailexist){
        throw new Error("User already exist!");
    }

    const hashedpassword = await bcrypt.hash(password,10);

    const user = await createUser({
        username,
        email,
        password: hashedpassword
    });
    return {
        name: user.name,
        email: user.email
    }
}
