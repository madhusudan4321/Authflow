import User from "@/models/user.model";

export async function findUserByEmail(email){
    return await User.findOne({email});
}

export async function createUser(userData){
    return await User.create(userData);
}