import { RouteType, TruckType, UserType } from "@/constant/general";

export  async function GetAllStaffService(position: string) : Promise<any> {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/get_all_users/${position}`, {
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

export  async function GetAllDriverService(position: string, truck_company: string) : Promise<UserType[]> {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/get_all_users/${position}/${truck_company}`, {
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


export  async function GetAllTrucksService() : Promise<TruckType[]> {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/get_all_trucks`, {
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


export  async function GetAllTruckCompanyService(id: string) : Promise<any> {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/get_trucks/${id}`, {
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





export  async function GetAllRoutes() : Promise<RouteType[]> {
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

export  async function GetAllSchedule() : Promise<RouteType[]> {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/get_all_schedule`, {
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