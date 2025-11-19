"use client";
import React, { useEffect, useState } from "react";
import AuthPageWrapper from "@/wrapper/AuthPageWrapper";
import { Icon } from "@iconify/react";
import { useRouter } from "next/navigation";
import ReCAPTCHA from "react-google-recaptcha";
import { LoginService } from "@/service/user-service/POST";
import { regex, toast } from "@/helper/general";

const Page = () => {
  const router = useRouter();
  const [isHide, setIsHide] = useState<boolean>(true);
  const [isCaptchaVerified, setIsCaptchaVerified] = useState(false);
  const [showWarning, setShowWarning] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [isTermsAccepted, setIsTermsAccepted] = useState(false);

  function onChange(value: any) {
    setIsCaptchaVerified(value);
  }

  const [data, setData] = useState({
    email: "",
    password: "",
  });

  useEffect(() => {
    const token = localStorage.getItem("role");
    if (token) router.push("/dashboard");
  }, []);

  const handleLogin = async () => {

    if (!data.email || !data.password)
      return toast("Email and password are required");
     if (!isTermsAccepted) return toast("Please accept the terms and conditions");
    if (!regex.test(data.email)) return toast("Invalid email format");
    if (data.password.length < 8)
      return toast("Password must be at least 8 characters long");
    if (!isCaptchaVerified) return toast("Please verify the captcha");

    try {
      const response = await LoginService(data);
      
       if (response.status.includes("successfull")) {
        return toast(response.status);
      }

      if (
        ["driver", "inspector", "barangay-staff"].includes(
          response?.data?.position
        )
      )
        return toast("You are not authorized to login.");

      if (response.status.includes("Successful")) {
        localStorage.setItem("token", response.token);
        localStorage.setItem("role", JSON.stringify(response.data));
        router.push("/dashboard");
      }

      

      return toast(response.status);
    } catch (error: any) {
      alert(error.message);
    }
  };

  return (
    <AuthPageWrapper className="bg-blue/10 max-lg:p-3 overflow-auto ">
      {showWarning && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white rounded-md shadow-lg p-6 w-[90%] max-w-lg text-center animate-fade-in">
            <Icon
              icon="mdi:alert-circle-outline"
              className="text-5xl text-blue mb-3 mx-auto"
            />
            <h1 className="text-lg font-semibold text-dgray mb-2">
              WARNING TO THE USERS OF SYSTEM
            </h1>
            <div className="text-xs text-lgray  text-justify p-1">
              <p>
                This computer system, including all related equipment, networks,
                and devices (including Internet access), is provided by the City
                Environmental Management Department (CEMD) of Mandaluyong City
                in accordance with agency policies for authorized official use
                only. It is provided to support the operations and management of
                the Geo-Tagging System for Effective Waste Monitoring.
              </p>

              <p className="mt-2">
                Authorized personnel may access this system to monitor its use,
                verify security procedures, ensure operational integrity, and
                maintain system survivability. Any information transmitted,
                stored, or processed by this system may be intercepted,
                recorded, copied, and used for authorized purposes at any time.
                Users of this system should have no expectation of privacy
                regarding their use of this system. By accessing or using this
                Geo-Tagging System, you acknowledge and consent to such
                monitoring. Evidence of unauthorized or illegal use discovered
                during monitoring may be used for administrative, civil, or
                criminal actions.
              </p>
            </div>

            <button
              onClick={() => setShowWarning(false)}
              className="mt-4 bg-blue text-white text-xs px-5 py-2 rounded-sm hover:bg-blue/80 transition"
            >
              I Understand
            </button>
          </div>
        </div>
      )}

      {showModal && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white rounded-md shadow-lg p-6 w-[90%] max-w-lg text-center animate-fade-in">
            <Icon
              icon="mdi:alert-circle-outline"
              className="text-5xl text-blue mb-3 mx-auto"
            />
            <h1 className="text-lg font-semibold text-dgray mb-2">
              Terms and Conditions
            </h1>
            <div className="text-xs text-lgray max-h-[200px] overflow-auto text-justify p-1">
              <p>
                By using the Geo-Tagging System for Effective Waste Monitoring
                provided by the City Environmental Management Department (CEMD)
                of Mandaluyong City, you agree to the following terms and
                conditions:
              </p>

              <p className="mt-2">
                1. <strong>Authorized Use:</strong> This system is provided for
                authorized use by designated personnel for the purposes of
                real-time solid waste tracking, reporting, and management only.
                <br />
                <br />
                2. <strong>Data Privacy and Security:</strong> User information
                and system data will be handled in accordance with applicable
                data privacy laws. Users must maintain the confidentiality of
                their login credentials and access rights.
                <br />
                <br />
                3. <strong>System Monitoring:</strong> All usage of this system
                may be monitored, recorded, and audited to ensure compliance
                with agency policies. Users consent that there is no expectation
                of privacy when using this system.
                <br />
                <br />
                4. <strong>Prohibited Activities:</strong> Unauthorized access,
                misuse, alteration, or distribution of system data or resources
                is prohibited and may subject the user to disciplinary, civil,
                or criminal action.
                <br />
                <br />
                5. <strong>User Responsibility:</strong> Users are responsible
                for the accuracy of the data they input and for promptly
                reporting any system issues or security concerns to the system
                administrator.
                <br />
                <br />
                6. <strong>Limitation of Liability:</strong> The CEMD is not
                liable for any direct or indirect damages resulting from the use
                or inability to use the system, including data loss or system
                downtime.
                <br />
                <br />
                7. <strong>Acceptance:</strong> By ticking the box below, you
                acknowledge that you have read, understood, and agree to abide
                by these Terms and Conditions.
              </p>
            </div>

            <button
              onClick={() => setShowModal(false)}
              className="mt-4 bg-blue text-white text-xs px-5 py-2 rounded-sm hover:bg-blue/80 transition"
            >
              Back
            </button>
          </div>
        </div>
      )}

      <div
        className="w-fit bg-white max-w-[400px] flex text-center flex-col gap-2.5 justify-center items-center
       rounded-md shadow-md p-5 drop-shadow-dgray"
      >
        <div className="bg-blue w-fit rounded-full p-3">
          <Icon
            icon="material-symbols:shield-outline"
            className="text-4xl text-white"
          />
        </div>

        <div>
          <h1 className="text-2xl font-semibold">CEMD Portal</h1>
          <p className="text-lgray text-xs">
            Sign in to access the Environmental Management Dashboard
          </p>
        </div>

        <div className="flex flex-col w-full justify-start items-center gap-4">
          <p className="text-dgray text-xs font-medium w-full text-start">
            Email Address
          </p>
          <input
            onChange={(e) => setData({ ...data, email: e.target.value })}
            value={data.email}
            type="email"
            className="p-2 text-xs placeholder:text-xs rounded-sm w-full bg-white border border-dgray/20"
            placeholder="admin@mandaluyong.gov.ph"
          />

          <p className="text-dgray text-xs font-medium w-full text-start">
            Password
          </p>
          <div className="w-full relative">
            <input
              onChange={(e) => setData({ ...data, password: e.target.value })}
              value={data.password}
              type={isHide ? "password" : "text"}
              className="p-2 text-xs placeholder:text-xs rounded-sm w-full bg-white border border-dgray/20"
              placeholder="Enter your password"
            />
            <Icon
              onClick={() => setIsHide(!isHide)}
              className="absolute text-xl cursor-pointer right-2 top-1/2 -translate-y-1/2 text-dgray"
              icon={isHide ? "iconamoon:eye-light" : "iconamoon:eye-off-thin"}
            />
          </div>

          <button
            onClick={handleLogin}
            className="bg-blue text-white w-full p-2 hover:bg-blue/80 hover:transition-all rounded-sm text-xs"
          >
            Sign In
          </button>

          <div className="flex items-center justify-center gap-2">
            <input onChange={(e) => setIsTermsAccepted(e.target.checked ? true : false)} type="checkbox" className="accent-blue" />
            <p className="text-[11px] text-lgray text-start">
              By clicking Continue, you agree to the Geo-Tagging System{" "}
              <span
                onClick={() => setShowModal(true)}
                className="text-blue cursor-pointer underline"
              >
                Terms and Conditions
              </span>{" "}
              and Privacy Notice.
            </p>
          </div>

          <div className="w-full flex justify-center">
            <ReCAPTCHA
              sitekey="6LeDjcorAAAAAClGx7QiWt3qf3r5IACpgxS9LAJL"
              onChange={onChange}
            />
          </div>

          <a
            onClick={() => router.push("/request-code")}
            className="cursor-pointer text-xs w-full text-center text-blue"
          >
            Forgot your password?
          </a>

          <a href="mailto:mandaluyongcemd@gmail.com" className="text-xs cursor-pointer w-full mt-4 text-center">
            Need help? Contact IT support or <br />
            <span className="text-blue">Technical Support</span>
          </a>
        </div>
      </div>
    </AuthPageWrapper>
  );
};

export default Page;
