"use client";
import React, { useState } from "react";
import AuthPageWrapper from "@/wrapper/AuthPageWrapper";
import { Icon } from "@iconify/react";
import { ResetPasswordService } from "@/service/user-service/POST";
import { useRouter } from "next/navigation";
import { useParams } from "next/navigation";
import { toast } from "@/helper/general";
const Page = () => {
 
   
  const router = useRouter();

  const { code } = useParams();
  

  const [data, setData] = useState({
    password: "",
    cpassword: "",
    email : ""
   
  });

  const [isHide, setIsHide] = useState<boolean>(false);

  

  const handleReset = async () => {
  try {
    if ( !data.password || !data.cpassword) {
      toast("All fields are required");
      return;
    }

    if (data.password !== data.cpassword) {
      toast("Passwords do not match");
      return;
    }

    if (data.password.length < 8) {
      toast("Password must be at least 8 characters long");
      return;
    }

     
    const passwordRegex = /^(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]+$/;

    if (!passwordRegex.test(data.password)) {
      toast("Password must contain at least one uppercase letter, one number, and one symbol");
      return;
    }

    const response = await ResetPasswordService({
      code,
      password: data.password,
    });

    toast(response.status);

    if (response.status.includes("successfully")) {
      return router.push("/");
    }
  } catch (error: any) {
    toast(error.message);
  }
};

  return (
    <AuthPageWrapper className="bg-blue/10 max-lg:p-3 ">
      <div
        className="w-fit max-w-[400px] bg-white flex  text-center flex-col gap-2 justify-center items-center
       rounded-md shadow-md p-5 drop-shadow-dgray"
      >
        <div className="bg-red w-fit rounded-full p-3">
          <Icon icon="mingcute:lock-line" className="text-4xl text-white" />
        </div>
        <div>
          <h1 className="text-2xl font-semibold text-gray">Forgot Password</h1>
          <p className="text-lgray text-xs">
           Change your password. Password must contain at least one uppercase letter, one number, and one symbol
          </p>
        </div>

        <div className="flex flex-col w-full  justify-start items-start gap-4">
     <p className="text-dgray text-xs font-medium">Password</p>
          <input
            value={data.password}
            onChange={(e) => setData({ ...data, password: e.target.value })}
            type={isHide ? "password" : "text"}
            className="p-2 text-xs placeholder:text-xs rounded-sm w-full bg-white border border-dgray/20"
            placeholder="Enter your password"
          />

          <p className="text-dgray text-xs font-medium">Confirm Password</p>
          <div className="w-full relative">
            <input
              value={data.cpassword}
              onChange={(e) => setData({ ...data, cpassword: e.target.value })}
              type={isHide ? "password" : "text"}
              className="p-2 text-xs placeholder:text-xs rounded-sm w-full bg-white border border-dgray/20"
              placeholder="Confirm your password"
            />
            <Icon
              onClick={() => setIsHide(!isHide)}
              className="absolute text-xl cursor-pointer 
                              right-2  top-1/2 -translate-y-1/2 text-dgray"
              icon={isHide ? "iconamoon:eye-light" : "iconamoon:eye-off-thin"}
            />
          </div>
          <button
            onClick={() => handleReset()}
            className="bg-red text-white w-full p-2
             hover:bg-red/80 hover:transition-all rounded-sm text-xs"
          >
            Reset Password
          </button>

           <a onClick={() => router.push("/")} className="text-xs cursor-pointer w-full text-dgray text-center">
            Go back to login
          </a>

          <a className="text-xs w-full mt-4 text-center">
            Need help? Contact IT support or <br />
            <span className="text-red"> Technical Support</span>
          </a>
        </div>
      </div>
    </AuthPageWrapper>
  );
};

export default Page;
