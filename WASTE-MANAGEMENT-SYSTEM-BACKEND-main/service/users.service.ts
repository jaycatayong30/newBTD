import { AuthCredentials, UserType } from "../types&constants/general";
import { supabase } from "../supabase/supabase";
import { encodeJWT } from "../utils/JWT.utils";
import {
  expirationDeterminer,
  expiry,
  fieldDeterminer,
} from "../utils/general.utils";
import { generateCode } from "../utils/general.utils";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

import {
  requestCode,
  sendPassword,
} from "../mail/templates/request-code.template";

export default class UsersService {
  async LoginService(creadentials: AuthCredentials): Promise<{
    data?: { id: string; name: string; email: string; role: string };
    token?: string;
    status?: string;
  }> {
    const { email, password } = creadentials;

    const { data, error }: any = await supabase
      .from("users")
      .select("*")
      .or(`email.eq.${email},employee_id.eq.${email},phone.eq.${email}`);

    if (error) {
      return { status: error.details };
    }

    if (data[0] && data[0].isPending) {
      return { status: "Your account is not yet approved" };
    }

    if (data.length <= 0) {
      return { status: "User not found" };
    }

    if (password && password != data[0].password) {
      return { status: "Invalid password" };
    }

    const token = await encodeJWT(data[0]);

    const selectedData = {
      id: data[0].id,
      name: data[0].name,
      email: data[0].email,
      role: data[0].role,
      truck_company: data[0].truck_company || "",
      position: data[0].position || "",
    };

    return { data: selectedData, token, status: "Login Successful" };
  }

  async CreateAccountService(creadentials: any): Promise<{ status: string }> {
    const { error } = await supabase.from("users").insert([creadentials]);

    if (
      ["truck-company", "dispatcher", "admin"].includes(creadentials.position) ||
      ["truck-company", "dispatcher", "admin"].includes(creadentials.role)
    ) {
      await resend.emails.send(sendPassword(creadentials, creadentials.email));
    }

    if (error) {
      return { status: error.details };
    }

    return { status: "Account created successfully" };
  }

  async RegisterAccountMobileService(
    creadentials: any
  ): Promise<{ status: string }> {
    const { error }: any = await supabase.from("users").insert([creadentials]);

    if (error) {
      return { status: error.details };
    }

    return {
      status:
        "Account created successfully. Check your phone for the verification code",
    };
  }

  async RequestCodeService(field: string): Promise<{ status: string }> {
    const isEmail = fieldDeterminer(field);
    const code = generateCode();

    const { data, error }: any = await supabase
      .from("users")
      .select("id")
      .or(`email.eq.${field},employee_id.eq.${field},phone.eq.${field}`);

    if (error) {
      return { status: error.details };
    }

    if (data.length <= 0) {
      return { status: "User not found" };
    }

    await supabase
      .from("users")
      .update({ code, code_expiry_start: expiry })
      .or(`email.eq.${field},employee_id.eq.${field},phone.eq.${field}`);

    let response: any = "";

    const { error: emailErr } = await resend.emails.send(
      requestCode(code, field)
    );

    if (emailErr) {
      response = { status: "Error sending email" };
    } else {
      response = { status: "Code sent successfully" };
    }

    return response;
  }

  async ValidateCodeService(code: string): Promise<{ status: string }> {
    const { data, error }: any = await supabase
      .from("users")
      .select("id, code, code_expiry_start")
      .or(`code.eq.${code}`);

    if (error) {
      return { status: error.details };
    }

    if (!data || data.length === 0) {
      return { status: "Invalid code" };
    }
    const user = data[0];

    const isExpired = await expirationDeterminer(
      parseFloat(user.code_expiry_start)
    );

    if (isExpired) {
      return { status: "Code has expired" };
    }

    console.log(user.code, code, "Test-code");

    if (user.code !== code) {
      return { status: "Invalid code" };
    }

    return {
      status: "Code validated successfully",
    };
  }

  async ResetPasswordService(datas: any): Promise<{ status: string }> {
    const { code, password } = datas;

    const { data, error }: any = await supabase
      .from("users")
      .select("id, code, code_expiry_start, email, password")
      .or(`code.eq.${code}`);

    if (error) {
      return { status: error.details };
    }

    if (!data || data.length === 0) {
      return { status: "User not found" };
    }
    const user = data[0];

    if (user.password == password) {
      return { status: "Password must be different from the current password" };
    }

    const isExpired = await expirationDeterminer(
      parseFloat(user.code_expiry_start)
    );

    if (isExpired) {
      return { status: "Code has expired" };
    }

    if (user.code !== code) {
      return { status: "Invalid code" };
    }

    await supabase
      .from("users")
      .update({ password, code: null, code_expiry_start: null })
      .or(`email.eq.${user.email}`);

    return { status: "Password reset successfully" };
  }

  async GetAllStaffService(
    position: string
  ): Promise<{ status: string; data?: UserType[] }> {
    const queryDeterminer = () => {
      switch (position) {
        case "barangay-staff":
          return "and(position.eq.barangay-staff,isPending.eq.false)";
        case "inspector":
          return "and(position.eq.inspector,isPending.eq.false)";
        case "driver":
          return "and(position.eq.driver,isPending.eq.false)";
        case "pending-driver":
          return "and(isPending.eq.true)";
        case "dispatcher":
          return "and(position.eq.dispatcher,isPending.eq.false)";
        case "admin":
          return "and(position.eq.admin,isPending.eq.false)";
        case "truck-company":
          return "and(position.eq.truck-company,isPending.eq.false)";
        default:
          return "and(position.eq.barangay-staff,isPending.eq.false)";
      }
    };

    const { data, error }: any = await supabase
      .from("users")
      .select("*")
      .or(queryDeterminer());

    if (error) {
      return { status: error.details };
    }

    if (data.length <= 0) {
      return { status: "No user found" };
    }

    return data;
  }

  async GetAllDriverService(
    position: string | undefined,
    truck_company: string | undefined
  ): Promise<{ status: string; data?: UserType[] }> {
    const { data, error }: any = await supabase.from("users").select("*")
    .eq("position", "driver")
    .eq("truck_company", truck_company);

    console.log(position, truck_company);

    if (error) {
      return { status: error.details };
    }

    if (data.length <= 0) {
      return { status: "No user found" };
    }

    return data;
  }

  async DeleteOneUserService(
    id: string | undefined
  ): Promise<{ status: string }> {
    const { error } = await supabase.from("users").delete().eq("id", id);

    if (error) {
      return { status: error.details };
    }

    return { status: "User deleted successfully" };
  }

  async RejectOneUserService(
    id: string | undefined
  ): Promise<{ status: string }> {
    const { error } = await supabase.from("users").delete().eq("id", id);

    if (error) {
      return { status: error.details };
    }

    const { data, error: error2 }: any = await supabase
      .from("users")
      .select("email,phone,password")
      .eq("id", id);

    if (error2) {
      return { status: error2.details };
    }

    const { error: emailErr } = await resend.emails.send(
      sendPassword(data[0], data[0].email)
    );

    if (emailErr) {
      return { status: "Error sending email" };
    }

    //node mailer or semaphore code mo

    return { status: "User deleted successfully" };
  }

  async AcceptOneUserService(
    id: string | undefined
  ): Promise<{ status: string }> {
    const { error } = await supabase
      .from("users")
      .update([{ isPending: false }])
      .eq("id", id);

    if (error) {
      return { status: error.details };
    }

    const { data, error: error2 }: any = await supabase
      .from("users")
      .select("email,phone,password,employee_id")
      .eq("id", id);

    if (error2) {
      return { status: error2.details };
    }

    const { error: emailErr } = await resend.emails.send(
      sendPassword(data[0], data[0].email)
    );

    if (emailErr) {
      return { status: "Error sending email" };
    }

    //node mailer or semaphore code mo

    return { status: "User accepted successfully" };
  }

  async UpdateOneUserService(
    id: string | undefined,
    creadentials: UserType
  ): Promise<{ status: string }> {
    const { error } = await supabase

      .from("users")
      .update(creadentials)
      .eq("id", id);

    if (error) {
      return { status: error.details };
    }

    return { status: "User updated successfully" };
  }

  async UpdateDriverOneUserService(
    creadentials: any
  ): Promise<{ status: string }> {
    const {
      email,

      employee_id,
      experience,

      license_no,
      name,

      phone,
    } = creadentials;

    const { data, error }: any = await supabase
      .from("users")
      .select("name")
      .eq("employee_id", employee_id);

    if (error) {
      return { status: error.details };
    }

    await supabase
      .from("trucks")
      .update([
        {
          assigned_driver: name,
          employee_id,
          license_no,
          experience,
          driver_email: email,
          driver_contact: phone,
        },
      ])
      .eq("assigned_driver", data[0].name);

    await supabase
      .from("routes")
      .update([
        {
          assigned_driver: name,
        },
      ])
      .eq("assigned_driver", data[0].name);

    const { error: error1 } = await supabase
      .from("users")
      .update(creadentials)
      .eq("name", data[0].name);

    if (error1) {
      return { status: error1.message };
    }

    return { status: "User updated successfully" };
  }
}
