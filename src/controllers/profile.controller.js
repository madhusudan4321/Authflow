export async function getProfileController(request) {
  try {
    const name = request.headers.get("x-user-name");
    const email = request.headers.get("x-user-email");

    if (!email) {
      return Response.json(
        { success: false, message: "Unauthorized" },
        { status: 401 }
      );
    }

    return Response.json({
      success: true,
      data: { name, email },
    });
  } catch (error) {
    return Response.json(
      { success: false, message: error.message },
      { status: 500 }
    );
  }
}
