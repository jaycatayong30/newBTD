import TrucksService from "../service/trucks.service";
import { Response, Request } from "express";
import { decodeJWT } from "../utils/JWT.utils";

const truckService = new TrucksService();

export default class TruckController {
  async GetAllTrucksController(req: Request, res: Response): Promise<Response> {
    try {
    
      const bearer = req.headers.authorization;

      const isVerified = await decodeJWT(bearer, res, [process.env.ROLE2 ?? ""]);

      if (!isVerified) return res.status(234).send({ status: "Unauthorized" });

      const response: any = await truckService.GetAllTrucksService();

      return res.status(200).send(response);
    } catch (error: any) {
      return res
        .status(500)
        .send({ status: `Error in get all trucks controller: ${error.message}` });
    }
  }

    async GetAllTrucksCompanyController(req: Request, res: Response): Promise<Response> {
    try {
    
      const bearer = req.headers.authorization;

      const isVerified = await decodeJWT(bearer, res, [ process.env.ROLE5 ?? ""]);

      if (!isVerified) return res.status(234).send({ status: "Unauthorized" });

      const { company } = req.params;

      const response = await truckService.GetAllTrucksCompanyService(company);

      return res.status(200).send(response);
    } catch (error: any) {
      return res
        .status(500)
        .send({ status: `Error in get all trucks company controller: ${error.message}` });
    }
  }

  async CreateTruckController(req: Request, res: Response): Promise<Response> {
    try {
      const bearer = req.headers.authorization;

      const isVerified = await decodeJWT(bearer, res, [process.env.ROLE2 ?? "" , process.env.ROLE5 ?? ""]);

      if (!isVerified) return res.status(234).send({ status: "Unauthorized" });

      const response = await truckService.CreateTruckService(req.body);

      return res.status(200).send(response);
    } catch (error: any) {
      return res
        .status(500)
        .send({ status: `Error in create truck controller: ${error.message}` });
    }
  }

  async UpdateTruckController(req: Request, res: Response): Promise<Response> {
    try {
      const bearer = req.headers.authorization;

      const isVerified = await decodeJWT(bearer, res, [process.env.ROLE2 ?? "",
        process.env.ROLE5 ?? "",
      ]);

      if (!isVerified) return res.status(234).send({ status: "Unauthorized" });

      const { id } = req.params;

      if (!id) {
        return res.status(400).send({ status: "Id is required" });
      }

       

      const response = await truckService.UpdateTruckService(id, req.body);

      return res.status(200).send(response);
    } catch (error: any) {
      return res
        .status(500)
        .send({ status: `Error in update truck controller: ${error.message}` });
    }
  }


  async DeleteTruckController(req: Request, res: Response): Promise<Response> {
    try {
      const bearer = req.headers.authorization;

      const isVerified = await decodeJWT(bearer, res, 
        [process.env.ROLE2 ?? "", process.env.ROLE5 ?? ""]);

      if (!isVerified) return res.status(234).send({ status: "Unauthorized" });

      const { id } = req.params;    

      if (!id) {
        return res.status(400).send({ status: "Id is required" });
      }

      const response = await truckService.DeleteTruckService(id);    

      return res.status(200).send(response);    
    } catch (error: any) {
      return res
        .status(500)
        .send({ status: `Error in delete truck controller: ${error.message}` });
    }
  }

  
}
