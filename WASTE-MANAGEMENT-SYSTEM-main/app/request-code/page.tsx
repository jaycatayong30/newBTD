"use client";
import { RequestCodeService } from "@/service/user-service/POST";
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import AuthPageWrapper from "@/wrapper/AuthPageWrapper";
import { Icon } from "@iconify/react";
import { regex, toast } from "@/helper/general";

const RequestCode = () => {
  const [data, setData] = useState();

  const router = useRouter();

  const handleRequestCode = async () => {
    try {
      if (!data) {
        toast("Email is required");
        return;
      }

      if (!regex.test(data)) {
        toast("Invalid email format");
        return;
      }

      const response = await RequestCodeService(data);

      toast(response.status);

      if (response.status.includes("successfully")) {
        return router.push(`/validate-code`);
      }
    } catch (error: any) {
      toast(error);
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
          <h1 className="text-2xl font-semibold text-gray">Request Code</h1>
          <p className="text-lgray text-xs">
            Enter your email address and we will send you a code to reset your
            password
          </p>
        </div>

        <div className="flex flex-col w-full  justify-start items-start gap-4">
          <p className="text-dgray text-start text-xs font-medium">Email</p>

          <input
            onChange={(e: any) => setData(e.target.value)}
            value={data}
            type="email"
            className="p-2 text-xs placeholder:text-xs rounded-sm w-full bg-white border border-dgray/20"
            placeholder="Enter your email"
          />

          <button
            onClick={handleRequestCode}
            className="bg-red text-white w-full p-2
             hover:bg-red/80 hover:transition-all rounded-sm text-xs"
          >
           Request Code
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

export default RequestCode;
