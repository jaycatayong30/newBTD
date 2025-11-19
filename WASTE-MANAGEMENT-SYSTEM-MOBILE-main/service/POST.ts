type Props = {
  email: string;
  password: string;
};
 // http://192.168.100.71:4000/
export  async function LoginService(data: Props) {
  try {
    const res = await fetch("https://cemd.onrender.com/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    const result = await res.json();

    console.log(result)

    if (!res.ok) {
      throw new Error(
        result.message || `Login failed with status ${res.status}`
      );
    }

    return result;
  } catch (error: any) {
    throw new Error(error.message || "Unexpected error during login");
  }
}


export  async function RequestCode(field : any) {
  try {
    const res = await fetch("https://cemd.onrender.com/request_code", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({field}),
    });

    const result = await res.json();

    console.log(result)

    if (!res.ok) {
      throw new Error(
        result.message || `request code failed with status ${res.status}`
      );
    }

    return result;
  } catch (error: any) {
    throw new Error(error.message || "Unexpected error during request code");
  }
}


export  async function ValidateCodeService(code : any) {
  try {
    const res = await fetch("https://cemd.onrender.com/validate_code", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({code}),
    });

    const result = await res.json();

    console.log(result)

    if (!res.ok) {
      throw new Error(
        result.message || `request code failed with status ${res.status}`
      );
    }

    return result;
  } catch (error: any) {
    throw new Error(error.message || "Unexpected error during request code");
  }
}



export  async function ResetPasswordService(data : any) {
  try {
    const res = await fetch("https://cemd.onrender.com/reset_password", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    const result = await res.json();

    console.log(result)

    if (!res.ok) {
      throw new Error(
        result.message || `reset failed with status ${res.status}`
      );
    }

    return result;
  } catch (error: any) {
    throw new Error(error.message || "Unexpected error during reset");
  }
}

export  async function RegisterService(data : any) {
  try {
    const res = await fetch("https://cemd.onrender.com/register_mobile", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    const result = await res.json();

    console.log(result)

    if (!res.ok) {
      throw new Error(
        result.message || `register failed with status ${res.status}`
      );
    }

    return result;
  } catch (error: any) {
    throw new Error(error.message || "Unexpected error during register");
  }
}

 