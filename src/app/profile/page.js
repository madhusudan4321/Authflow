import { headers } from "next/headers";

export default async function ProfilePage() {
  // proxy.js already verified the cookie and attached these headers
  const headerList = await headers();
  const name = headerList.get("x-user-name");
  const email = headerList.get("x-user-email");

  return (
    <div className="min-h-screen bg-neutral-950 text-white p-8 flex items-center justify-center">
      <div className="w-full max-w-md bg-neutral-900 p-6 rounded-lg border border-neutral-800 space-y-4">
        <h1 className="text-2xl font-bold">Profile</h1>

        <div className="space-y-2 text-neutral-300">
          <p>
            <span className="font-semibold text-white">Name:</span> {name}
          </p>
          <p>
            <span className="font-semibold text-white">Email:</span> {email}
          </p>
        </div>
      </div>
    </div>
  );
}
