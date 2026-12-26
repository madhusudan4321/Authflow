"use client"

import Link from "next/link"
import {useState} from "react"

export default function Register(){
    const [formData, setFormData] = useState({
        name:"",
        email:"",
        password:""
    });

    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);

    function handleChange(e){
        const {name,value} = e.target
        setFormData({
           ...formData,
           [name]:value 
        });
    }
    
    async function handleSubmit(e){
        e.preventDefault();//stops the browser's built-in default action from happening for eg refresh when click submit

        setLoading(true);
        setMessage("");

        try{
            const response = await fetch("/api/auth/register",{
                method: "POST",
                headers: {
                    "Content-Type":"application/json"
                },
                body: JSON.stringify(formData)
            });

            const result = await response.json();

            if(!response.ok){
                setMessage(result.message || "Registration Failed!");
                return;
            }
            setMessage(result.message);
            setFormData({
                name:"",
                email:"",
                password:""
            });
        }catch(error){
            setMessage("Something went wrong. Please try again.");
        }finally{
            setLoading(false);
        }
    }

    return(
        <div className="flex min-h-screen items-center justify-center">
            <div className="w-80 space-y-40">
                <h1 className="text-2xl font-bold">
                    Register
                </h1>

                <form
                    onSubmit={handleSubmit}
                    className="flex flex-col gap-3">

                        <input
                            type="text"
                            name="name"
                            placeholder="Full Name"
                            value={formData.name}
                            onChange={handleChange}
                            className="border p-2 rounded"
                            required
                        />
                        <input
                            type="email"
                            name="email"
                            placeholder="Enter email"
                            value={formData.email}
                            onChange={handleChange}
                            className="border p-2 rounded"
                            required
                        />
                        <input
                            type="password"
                            name="password"
                            placeholder="Enter Password"
                            value={formData.password}
                            onChange={handleChange}
                            className="border p-2 rounded"
                            required
                        />

                        <button
                            type="submit"
                            disabled={loading}
                            className="bg-blue-600 text-white p-2 rounded disabled:opacity-50"
                        >
                            {loading ? "Registering..." : "Register"}
                        </button>

                    </form>
                    <p className="text-sm">Already have an account?
                        <Link
                            href="/login"
                            className="text-blue-600 ml-1" 
                        >
                            Login
                        </Link>
                    </p>
            </div>
        </div>
    );
}