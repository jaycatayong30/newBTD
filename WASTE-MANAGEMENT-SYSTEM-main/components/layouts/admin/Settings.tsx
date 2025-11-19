"use client";
import React, { useEffect, useState } from "react";
import Navbar from "../../molecule/Navbar";

import { supabase } from "@/hooks/supabase";
import { dateFormatter, toast } from "@/helper/general";
const Settings = () => {
  const [formData, setFormData] = useState<any>({});
  const [loading, setLoading] = useState(false);
  const userId = JSON.parse(localStorage.getItem("role") || "{}").id;
  const [confirmPassword, setConfirmPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [oldPassword, setOldPassword] = useState("");

  useEffect(() => {
    const fetchUser = async () => {
      setLoading(true);
      const { data, error } = await supabase
        .from("users")
        .select("*")
        .eq("id", userId)
        .single();

      if (error) {
        console.error(error);
      } else {
        setFormData(data);
      }
      setLoading(false);
    };

    fetchUser();
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleUpdate = async () => {
    const regex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (formData.phone.length != 11)
      return toast("Invalid phone number format.");
    if (!regex.test(formData.email)) return toast("Invalid email format.");
    if (!regex.test(formData.emergency_email))
      return toast("Invalid emergency email format.");
    if (formData.emergency_no.length != 11)
      return toast("Invalid emergency number format.");

    setLoading(true);
    const { error } = await supabase
      .from("users")
      .update(formData)
      .eq("id", userId);

    if (error) {
      console.error(error);
      toast(error.details);
    } else {
      toast("Profile updated!");
    }
    setLoading(false);
  };

  const handleUpdatePassword = async () => {
    if (!oldPassword || !confirmPassword) return toast("Fill all fields");
    if (formData.password != oldPassword)
      return toast("Old password is incorrect.");

    if (newPassword != confirmPassword)
      return toast("New password does not match.");
    if (newPassword.length < 8)
      return toast("Password must be at least 8 characters.");

    const { error } = await supabase
      .from("users")
      .update({
        password: newPassword,
      })
      .eq("id", userId);

    if (error) {
      console.error(error);
      toast("Error updating password");
    } else {
      toast("Password updated!");
    }

    window.location.reload();
  };

  return (
    <div className="h-full w-full ">
      <Navbar
        title="Security"
        description="Change your email and password to keep your account secure."
      >
        <div></div>
      </Navbar>
      <div className="p-4 w-full">
        <div className="bg-white p-5 flex items-start gap-3 justify-between w-full rounded-md border-dgray/20 border">
          {/* Personal Information */}
          <div className="w-1/2">
            <h1 className="font-semibold text-xl ">Personal Information</h1>
            <p className="text-lgray text-xs">
              Change your account's personal information
            </p>

            <div>
              <div className="mt-5 grid grid-cols-3 gap-4">
                <div className="flex flex-col gap-2">
                  <h1 className="text-xs">Name</h1>
                  <input
                    name="name"
                    type="text"
                    value={formData.name || ""}
                    onChange={handleChange}
                    className="text-xs p-[7px] w-full border-dgray/30 border outline-none rounded-sm"
                    placeholder="Enter your full name"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <h1 className="text-xs">
                    Birthdate{" "}
                    <span className="text-[10px] text-llgray">
                      {formData.birthday}
                    </span>
                  </h1>
                  <input
                    name="birthday"
                    type="date"
                    value={formData.birthday || ""}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        birthday: dateFormatter(e.target.value),
                      })
                    }
                    className="text-xs p-[7px] w-full border-dgray/30 border outline-none rounded-sm"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <h1 className="text-xs">Address</h1>
                  <input
                    name="address"
                    type="text"
                    value={formData.address || ""}
                    onChange={handleChange}
                    className="text-xs p-[7px] w-full border-dgray/30 border outline-none rounded-sm"
                    placeholder="Enter your address"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <h1 className="text-xs">Email</h1>
                  <input
                    name="email"
                    type="email"
                    value={formData.email || ""}
                    onChange={handleChange}
                    className="text-xs p-[7px] w-full border-dgray/30 border outline-none rounded-sm"
                    placeholder="Enter your full name"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <h1 className="text-xs">Phone</h1>
                  <input
                    name="phone"
                    type="tel"
                    value={formData.phone || ""}
                    onChange={handleChange}
                    className="text-xs p-[7px] w-full border-dgray/30 border outline-none rounded-sm"
                    placeholder="Enter your phone number"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <h1 className="text-xs">Employee ID</h1>
                  <input
                    name="employee_id"
                    type="text"
                    readOnly
                    value={formData.employee_id || ""}
                    onChange={handleChange}
                    className="text-xs p-[7px] w-full border-dgray/30 border outline-none rounded-sm"
                    placeholder="Enter your employee ID"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <h1 className="text-xs">Position</h1>
                  <input
                    name="position"
                    type="text"
                    readOnly
                    value={formData.position || ""}
                    onChange={handleChange}
                    className="text-xs p-[7px] w-full border-dgray/30 border outline-none rounded-sm"
                    placeholder="Enter your position"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <h1 className="text-xs">Gender</h1>
                  <input
                    name="gender"
                    type="text"
                    value={formData.gender || ""}
                    onChange={handleChange}
                    className="text-xs p-[7px] w-full border-dgray/30 border outline-none rounded-sm"
                    placeholder="Enter your gender"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <h1 className="text-xs">Emergency Contact</h1>
                  <input
                    name="emergency_no"
                    type="tel"
                    value={formData.emergency_no || ""}
                    onChange={handleChange}
                    className="text-xs p-[7px] w-full border-dgray/30 border outline-none rounded-sm"
                    placeholder="Enter emergency contact number"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <h1 className="text-xs">Emergency Email</h1>
                  <input
                    name="emergency_email"
                    type="email"
                    value={formData.emergency_email || ""}
                    onChange={handleChange}
                    className="text-xs p-[7px] w-full border-dgray/30 border outline-none rounded-sm"
                    placeholder="Enter emergency contact email"
                  />
                </div>
              </div>
              <button
                onClick={handleUpdate}
                disabled={loading}
                className="bg-blue text-xs text-white mt-4 py-1.5 px-4 rounded-sm"
              >
                Update
              </button>
            </div>
          </div>

          {/* Security */}
          <div className="w-1/2 h-full ">
            <h1 className="font-semibold text-xl ">Security</h1>
            <p className="text-lgray text-xs">Change your password</p>

            <div>
              <div className="mt-5 grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-2">
                  <h1 className="text-xs">Old Password</h1>
                  <input
                    name="password"
                    type="password"
                    onChange={(e) => setOldPassword(e.target.value)}
                    value={oldPassword}
                    className="text-xs p-[7px] w-full border-dgray/30 border outline-none rounded-sm"
                    placeholder="Enter new password"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <h1 className="text-xs">New Passowrd</h1>
                  <input
                    name="password"
                    type="password"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    className="text-xs p-[7px] w-full border-dgray/30 border outline-none rounded-sm"
                    placeholder="Enter new password"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <h1 className="text-xs">Confirm Password</h1>
                  <input
                    name="password"
                    type="password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className="text-xs p-[7px] w-full border-dgray/30 border outline-none rounded-sm"
                    placeholder="Enter new password"
                  />
                </div>
              </div>
              <button
                onClick={handleUpdatePassword}
                disabled={loading}
                className="bg-blue text-xs text-white py-1.5 mt-3 px-4 rounded-sm"
              >
                Update
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;
