// export async function GET(request) {
//   // proxy.js already verified the cookie and attached these headers
//   const email = request.headers.get("x-user-email");
//   const name = request.headers.get("x-user-name");

//   return Response.json({
//     success: true,
//     data: { name, email },
//   });
// }

import { getProfileController } from "@/controllers/profile.controller";

export async function GET(request) {
  return getProfileController(request);
}

