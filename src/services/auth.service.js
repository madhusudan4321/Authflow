export async function registerService(data){
    const {name,email,password} = data;

    return{
        name,
        email
    };
}

export async function loginService(data){
    const {name,email,password} = data;

    return{
        name,
        email
    }
}