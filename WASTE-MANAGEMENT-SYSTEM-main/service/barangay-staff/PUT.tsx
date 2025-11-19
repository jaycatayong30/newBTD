export  async function EditAccountService(id: string , data: any) {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/update_users/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${localStorage.getItem("token")}`,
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