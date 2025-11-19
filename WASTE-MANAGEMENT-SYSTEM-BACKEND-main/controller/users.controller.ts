import AuthService from "../service/users.service";
import { Response, Request } from "express";
import { AuthCredentials, UserType } from "../types&constants/general";
import { decodeJWT } from "../utils/JWT.utils";

const authService = new AuthService();

export default class AuthController {
  async LoginController(req: Request, res: Response): Promise<Response> {
    try {
      const { email, password }: AuthCredentials = req.body;

      if (!email || !password) {
        return res
          .status(234)
          .send({ status: "Email and password are required" });
      }

      console.log(req.body);
      const response = await authService.LoginService(req.body);

      return res.status(200).send(response);
    } catch (error: any) {
      return res
        .status(500)
        .send({ status: `Error in login controller: ${error.message}` });
    }
  }

  async CheckJwtController(req: Request, res: Response): Promise<Response> {
    try {
      const bearer = req.headers.authorization;

      const isVerified = await decodeJWT(bearer, res, [
        process.env.ROLE2,
        process.env.ROLE5,
        process.env.ROLE4,
      ]);

      if (!isVerified) return res.status(200).send({ status: "Expired" });

      return res.status(200).send({ status: "Authorized" });
    } catch (error: any) {
      return res
        .status(500)
        .send({ status: `Error in check jwt controller: ${error.message}` });
    }
  }

  async CreateAccountController(
    req: Request,
    res: Response
  ): Promise<Response> {
    try {
      const bearer = req.headers.authorization;

      const isVerified = await decodeJWT(bearer, res, [
        process.env.ROLE2 ?? "",
        process.env.ROLE5 ?? "",
      ]);

      if (!isVerified) return isVerified;

      const { email, password }: UserType = req.body;

      console.log(req.body);

      if (!email || !password) {
        return res
          .status(234)
          .send({ status: "Email and password are required" });
      }

      const response = await authService.CreateAccountService(req.body);

      return res.status(200).send(response);
    } catch (error: any) {
      return res.status(500).send({
        status: `Error in create account controller: ${error.message}`,
      });
    }
  }

  async RegisterAccountMobileController(
    req: Request,
    res: Response
  ): Promise<Response> {
    try {
      const { phone, password }: UserType = req.body;

      if (!phone || !password) {
        return res
          .status(234)
          .send({ status: "Phone and password are required" });
      }

      const response = await authService.RegisterAccountMobileService(req.body);

      return res.status(200).send(response);
    } catch (error: any) {
      return res.status(500).send({
        status: `Error in register account mobile controller: ${error.message}`,
      });
    }
  }

  async RequestCodeController(req: Request, res: Response): Promise<Response> {
    try {
      const { field }: { field: string } = req.body;

      if (!field) {
        return res.status(234).send({ status: "Field is required" });
      }

      const response = await authService.RequestCodeService(field);

      return res.status(200).send(response);
    } catch (error: any) {
      return res
        .status(500)
        .send({ status: `Error in request code controller: ${error.message}` });
    }
  }

    async ValidateCodeController(req: Request, res: Response): Promise<Response> {
    try {
      const { code }: { code: string } = req.body;

      if (!code) {
        return res.status(234).send({ status: "Code is required" });
      }

      const response = await authService.ValidateCodeService(code);

      return res.status(200).send(response);
    } catch (error: any) {
      return res
        .status(500)
        .send({ status: `Error in request code controller: ${error.message}` });
    }
  }

  async ResetPasswordController(
    req: Request,
    res: Response
  ): Promise<Response> {
    try {
      const response = await authService.ResetPasswordService(req.body);

      return res.status(200).send(response);
    } catch (error: any) {
      return res.status(500).send({
        status: `Error in reset password controller: ${error.message}`,
      });
    }
  }

  async GetAllUsersController(req: Request, res: Response): Promise<Response> {
    try {
      const bearer = req.headers.authorization;

      const isVerified = await decodeJWT(bearer, res, [
        process.env.ROLE2 ?? "",
        process.env.ROLE5 ?? "",
        process.env.ROLE4 ?? "",
      ]);

      if (!isVerified) return res.status(401).send({ status: "Unauthorized" });

      const { position } = req.params;

      if (!position) {
        return res.status(234).send({ status: "Position is required" });
      }

      const response = await authService.GetAllStaffService(position as string);

      return res.status(200).send(response);
    } catch (error: any) {
      return res.status(500).send({
        status: `Error in get all users controller: ${error.message}`,
      });
    }
  }

  async GetAllCompanyUsersController(
    req: Request,
    res: Response
  ): Promise<Response> {
    try {
      const bearer = req.headers.authorization;

      const isVerified = await decodeJWT(bearer, res, [
        process.env.ROLE5 ?? "",
        process.env.ROLE4 ?? "",
      ]);

      if (!isVerified) return res.status(234).send({ status: "Unauthorized" });

      const { position, company } = req.params;

      console.log(req.params);

      if (!position || !company) {
        return res.status(234).send({ status: "Position is required" });
      }

      const response = await authService.GetAllDriverService(position, company);

      return res.status(200).send(response);
    } catch (error: any) {
      return res.status(500).send({
        status: `Error in get all users controller: ${error.message}`,
      });
    }
  }

  async DeleteOneUserController(
    req: Request,
    res: Response
  ): Promise<Response> {
    try {
      const bearer = req.headers.authorization;

      const isVerified = await decodeJWT(bearer, res, [
        process.env.ROLE2 ?? "",
        process.env.ROLE5 ?? "",
      ]);

      if (!isVerified) return res.status(234).send({ status: "Unauthorized" });

      const { id } = req.params;

      const response = await authService.DeleteOneUserService(id);

      return res.status(200).send(response);
    } catch (error: any) {
      return res.status(500).send({
        status: `Error in delete one user controller: ${error.message}`,
      });
    }
  }

  async RejectOneUserController(
    req: Request,
    res: Response
  ): Promise<Response> {
    try {
      const bearer = req.headers.authorization;

      const isVerified = await decodeJWT(bearer, res, [
        process.env.ROLE2 ?? "",
      ]);

      if (!isVerified) return res.status(234).send({ status: "Unauthorized" });

      const { id } = req.params;

      const response = await authService.RejectOneUserService(id);

      return res.status(200).send(response);
    } catch (error: any) {
      return res.status(500).send({
        status: `Error in reject one user controller: ${error.message}`,
      });
    }
  }

  async AcceptOneUserController(
    req: Request,
    res: Response
  ): Promise<Response> {
    try {
      const bearer = req.headers.authorization;

      const isVerified = await decodeJWT(bearer, res, [
        process.env.ROLE2 ?? "",
      ]);

      if (!isVerified) return res.status(234).send({ status: "Unauthorized" });

      const { id } = req.params;

      const response = await authService.AcceptOneUserService(id);

      return res.status(200).send(response);
    } catch (error: any) {
      return res.status(500).send({
        status: `Error in accept one user controller: ${error.message}`,
      });
    }
  }

  async UpdateOneUserController(
    req: Request,
    res: Response
  ): Promise<Response> {
    try {
      const bearer = req.headers.authorization;

      const isVerified = await decodeJWT(bearer, res, [
        process.env.ROLE2 ?? "",
      ]);

      if (!isVerified) return res.status(234).send({ status: "Unauthorized" });

      const { id, field } = req.params;

      const response = await authService.UpdateOneUserService(id, req.body);

      return res.status(200).send(response);
    } catch (error: any) {
      return res.status(500).send({
        status: `Error in update one user controller: ${error.message}`,
      });
    }
  }

  async UpdateDriverUserController(
    req: Request,
    res: Response
  ): Promise<Response> {
    try {
      const bearer = req.headers.authorization;

      const isVerified = await decodeJWT(bearer, res, [
        process.env.ROLE2 ?? "",
        process.env.ROLE5 ?? "",
      ]);

      if (!isVerified) return res.status(234).send({ status: "Unauthorized" });

      const response = await authService.UpdateDriverOneUserService(req.body);

      return res.status(200).send(response);
    } catch (error: any) {
      return res.status(500).send({
        status: `Error in update one user controller: ${error.message}`,
      });
    }
  }
}
