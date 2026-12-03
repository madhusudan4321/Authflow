import Link from "next/link"

export default function Register(){
    return(
        <div className="flex min-h-screen items-center justify-center">
            <div classname="w-80 space-y-4">
                <h1 className="text-2xl font-bold">
                    Register
                </h1>
                <form className="flex flex-col gap-3">
                    <input
                        type="text"
                        placeholder="FullName"
                        className="border p-2 rounded"
                        required
                    />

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
                    >
                        Register
                    </button>
                </form>

                <p className="text-sm">
                    Already have an account?
                    <Link
                    href="/login"
                    className="text-blue-600 ml-1"> Login </Link>
                </p>
            </div>
        </div>
    );
}