import Link from "next/link";
export default function Login(){
    return (
        <div className="flex min-h-screen items-center justify-center">
            <div className="w-80 space-y-4">
                <h1 className="">
                    Login
                </h1>

                <form className="flex flex-col gap-3">
                    <input
                        type="email"
                        placeholder="Email"
                        className="border p-2 rounded"
                        required
                    />
                    <input
                    type="password"
                    placeholder="Password"
                    className="border p-2 rounded"
                    required
                    />

                    <button
                    type="submit"
                    className="bg-blue-600 text-white p-2 rounded"
                    >Login</button> 

                </form>
                <p className="text-sm">Don't have an account?<Link href="/register" className="text-blue-600 ml-1">Register</Link></p>
            </div>
        </div>
    );
}