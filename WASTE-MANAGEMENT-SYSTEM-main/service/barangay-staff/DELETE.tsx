export  async function DeleteAccountService(id:  string | undefined) {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/delete_user/${id}`, {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${localStorage.getItem("token")}`,
      },
     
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