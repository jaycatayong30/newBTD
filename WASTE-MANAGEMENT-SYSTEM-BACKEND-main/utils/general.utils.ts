 const rateLimit = require("express-rate-limit");

export const fieldDeterminer = (field: string) => {
  return field.includes("@") ? "email" : "phone";
};

export const expiry = new Date().getTime();
 
export const expirationDeterminer = async (start: number | string) => {
  const now = Date.now();


  let startTime = Number(start);

 
  console.log(startTime)
  console.log(now)



  const diffMinutes = (now - startTime) 
  
  console.log(diffMinutes)

 

  return diffMinutes >= 600000;
};



export const automatedValueChecker = (
  object: any
): { status: boolean; message: string } => {
  Object.entries(object).forEach(([key, value]) => {
    if (value == "" || value == null || value == undefined) {
      return { status: true, message: `${key} is required` };
    }
  });

  return { status: false, message: "Success" };
};



 
export const limiter = rateLimit({
  windowMs: 3_600_000,
  max: 50,
  standardHeaders: true,
  legacyHeaders: false,
  status: "Too many requests from this IP, please try again",
});


export function generateCode() {
  const characters = "0123456789";
  let code = "";
  for (let i = 0; i < 6; i++) {
    const randomIndex = Math.floor(Math.random() * characters.length);
    code += characters.charAt(randomIndex);
  }
  return code;
}

 