export  async function CreateRouteService(data: any) {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/create_route`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(data),
    });

    const result = await res.json();

   

    if (!res.ok) {
      throw new Error(
        result.status
      );
    }

    return result;
  } catch (error: any) {
    throw new Error(error.message);
  }
}