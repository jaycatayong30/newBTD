type Props = {
  email: string;
  password: string;
};

export async function LoginService(data: Props) {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    const result = await res.json();

    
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

export async function RequestCodeService(field: string) {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/request_code`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ field }),
    });

    const result = await res.json();

    if (!res.ok) {
      throw new Error(result.status);
    }

    return result;
  } catch (error: any) {
    throw new Error(error.status);
  }
}

export async function ValidateCodeService(code: string) {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/validate_code`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ code }),
    });

    const result = await res.json();

    if (!res.ok) {
      throw new Error(result.status);
    }

    return result;
  } catch (error: any) {
    throw new Error(error.status);
  }
}

export async function ResetPasswordService(data: {
  code: any;
  password: string;
}) {
  try {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/reset_password`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      }
    );

    const result = await res.json();

    if (!res.ok) {
      throw new Error(result.status);
    }

    return result;
  } catch (error: any) {
    throw new Error(error.message);
  }
}

export async function CheckJwt() {
  try {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/check`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${localStorage.getItem("token")}`,
        },
        body: JSON.stringify({}),
      }
    );

    const result = await res.json();

    if (!res.ok) {
      throw new Error(result.status);
    }

    return result;
  } catch (error: any) {
    throw new Error(error.message);
  }
}

export const generateText = async (prompt: string) => {
  const apiKey = process.env.NEXT_PUBLIC_GEMINI_API_KEY;

  const response = await fetch(
     `https://generativelanguage.googleapis.com/v1/models/gemini-2.5-flash:generateContent?key=${apiKey}`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        contents: [
          {
            parts: [{ text: prompt }],
          },
          
        ],
      }),
    }
  );

  const data = await response.json();

  const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;

  if (!text) {
    throw new Error("No response text found from Gemini API.");
  }

  return text;
};
