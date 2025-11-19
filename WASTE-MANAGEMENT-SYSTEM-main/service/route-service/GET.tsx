

export  async function GetAllRouteIdService() : Promise<any> {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/get_route_id`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json"
      },
    });

    const result = await res.json();

    
    if (!res.ok) {
      throw new Error(
        result.status  
      );
    }

    return result || []
  } catch (error: any) {
    throw new Error(error.status);
  }
}



export  async function GetAllRoutes() : Promise<any[]> {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/get_all_routes`, {
      method: "GET",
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

    return result || []
  } catch (error: any) {
    throw new Error(error.status);
  }
}