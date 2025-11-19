export  async function DeleteRouteService(id: any) {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/delete_route/${id}`, {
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




export  async function DeleteTruckService(id: string ) {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/delete_truck/${id}`, {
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