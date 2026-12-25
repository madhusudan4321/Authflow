'use client'
import Link from "next/link";
import {useState} from "react"
export default function Login(){
    const [formData,setFormData] = useState({email:"",password:""});
    const handleChange=(e)=>{
        const {name,value} = e.target;
        setFormData((prev)=>({
            ...prev,
            [name]:value
        }));
    }
    const[loading,setLoading] = useState(false);
    const[message,setMessage] = useState("");

    const  handleSubmit= async(e)=>{
        e.preventDefault();
        setLoading(true);
        setMessage("");
        try{
            const response = await fetch("/api/auth/login",{
                method:"POST",
                headers:{
                    "Content-Type":"application/json"
                },
                body:JSON.stringify(formData)
            });
            const result = await response.json();
            if(!response.ok){
                setMessage(result.message||"Login failed..Try Again!");
                return;
            }
            setMessage(result.message)
            setFormData({
                email:"",
                password:""
            });
        }catch(error){
            setMessage("Something went wrong! Please Try again!")
        }finally{
            setLoading(false)
        } 
    }
    return (
        <div className="flex min-h-screen items-center justify-center">
            <div className="w-80 space-y-4">
                <h1 className="">
                    Login
                </h1>

                <form onSubmit={handleSubmit} className="flex flex-col gap-3">
                
                    <input
                        type="email"
                        placeholder="Email"
                        name="email" //tells handlechange: where to save what you type
                        value={formData.email}//tells handlechange what to save
                        onChange={handleChange}
                        className="border p-2 rounded"
                        required
                    />
                    <input
                    type="password"
                    placeholder="Password"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    className="border p-2 rounded"
                    required
                    />

                    <button
                    type="submit"
                    disabled={loading}//When loading is true, the button becomes unclickable so users cannot send duplicate registration requests.
                    className="bg-blue-600 text-white p-2 rounded"
                    >Login</button> 

                </form>
                <p className="text-sm">Don't have an account?<Link href="/register" className="text-blue-600 ml-1">Register</Link></p>
            </div>
        </div>
    );
}