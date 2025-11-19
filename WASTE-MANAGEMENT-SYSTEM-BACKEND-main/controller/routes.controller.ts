import RouteService from "../service/routes.service";
import { Response, Request } from "express";
import { decodeJWT } from "../utils/JWT.utils";

const routeService = new RouteService();

export default class RouteController {
  async GetAllRoutesController(req: Request, res: Response): Promise<Response> {
    try {

      const bearer = req.headers.authorization;

      const isVerified = await decodeJWT(bearer, res, [
        process.env.ROLE2 ?? "", process.env.ROLE4 ?? ""
      ]);

      if (!isVerified) return res.status(234).send({ status: "Unauthorized" });


      const response = await routeService.GetAllRoutesService();

      return res.status(200).send(response);
    } catch (error: any) {
      return res
        .status(500)
        .send({
          status: `Error in get all routes controller: ${error.message}`,
      });
    }
  }

  

  async GetRoutesIdController(req: Request, res: Response): Promise<Response> {
    try {


      const response = await routeService.GetRouteIdService();

      return res.status(200).send(response);
    } catch (error: any) {
      return res
        .status(500)
        .send({
          status: `Error in get all routes controller: ${error.message}`,
      });
    }
  }

  async CreateRouteController(req: Request, res: Response): Promise<Response> {
    try {

      const { route, assigned_route, schedule, time, status, route_id } = req.body;

      if (!route || assigned_route.length <= 0 || schedule.length <= 0
         || !time.start || !time.end || !status || !route_id) {
        return res.status(234).send({ status: "All fields are required" });
      }
     
      const response = await routeService.CreateRouteService(req.body);

     

      return res.status(200).send(response);
    } catch (error: any) {
      return res
        .status(500)
        .send({ status: `Error in create route controller: ${error.message}` });
    }
  }

  async DeleteRouteController(req: Request, res: Response): Promise<Response> {
    try {
      const bearer = req.headers.authorization;

      const isVerified = await decodeJWT(bearer, res, [
        process.env.ROLE2 ?? "",
      ]);

      if (!isVerified) return res.status(234).send({ status: "Unauthorized" });

      const { id } = req.params;

      if (!id) {
        return res.status(400).send({ status: "Id is required" });
      }

      const response = await routeService.DeleteRouteService(id);

      return res.status(200).send(response);
    } catch (error: any) {
      return res
        .status(500)
        .send({ status: `Error in delete route controller: ${error.message}` });
    }
  }

  async UpdateRouteController(req: Request, res: Response): Promise<Response> {
    try {
      const bearer = req.headers.authorization;

      const isVerified = await decodeJWT(bearer, res, [
        process.env.ROLE2 ?? "",
      ]);

      if (!isVerified) return res.status(234).send({ status: "Unauthorized" });

      const { id } = req.params;


      if (!id) {
        return res.status(400).send({ status: "Id is required" });
      }

      const response = await routeService.UpdateOneRouteService(id, req.body);

      return res.status(200).send(response);
    } catch (error: any) {
      return res
        .status(500)
        .send({ status: `Error in update route controller: ${error.message}` });
    }
  }

  async GetAllScheduleController(
    req: Request,
    res: Response
  ): Promise<Response> {
    try {
      const bearer = req.headers.authorization;

      const isVerified = await decodeJWT(bearer, res, [
        process.env.ROLE2 ?? "", process.env.ROLE4 ?? "",
      ]);

      if (!isVerified) return res.status(234).send({ status: "Unauthorized" });

      const response = await routeService.GetAllScheduleService();

      return res.status(200).send(response);
    } catch (error: any) {
      return res
        .status(500)
        .send({ status: `Error in get all schedule controller: ${error.message}` });
    }
  }
}
