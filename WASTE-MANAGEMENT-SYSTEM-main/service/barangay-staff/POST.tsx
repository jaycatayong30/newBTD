export  async function CreateAccountService(data: any) {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/register`, {
      method: "POST",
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


export  async function CreateTruckService(data: any) {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/create_truck`, {
      method: "POST",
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


 export  async function AcceptPendingDriver(id: any) {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/accept_user/${id}`, {
      method: "POST",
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

 export  async function RejectPendingDriver(id: any) {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/reject_user/${id}`, {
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