import { Router } from "express";
 import UserController from "./controller/users.controller";
 import RouteController from "./controller/routes.controller";
 import TruckController from "./controller/trucks.controller";
 import { limiter } from "./utils/general.utils";

 const userController = new UserController();
 const routeController = new RouteController();
 const truckController = new TruckController();


function routes(): Router {
  const router: Router = Router();

  router.post("/login",limiter, userController.LoginController);
  router.post("/register",limiter, userController.CreateAccountController);
  router.post("/check", userController.CheckJwtController);
  router.post("/register_mobile",limiter, userController.RegisterAccountMobileController);
  router.post("/accept_user/:id", userController.AcceptOneUserController);
  router.delete("/reject_user/:id", userController.RejectOneUserController);
  router.post("/request_code",limiter, userController.RequestCodeController);
  router.post("/validate_code",limiter, userController.ValidateCodeController);
  router.post("/reset_password",limiter, userController.ResetPasswordController);
  
  router.get("/get_all_users/:position", userController.GetAllUsersController);
  router.get("/get_all_users/:position/:company", userController.GetAllCompanyUsersController);
  router.delete("/delete_user/:id", userController.DeleteOneUserController);
  router.put("/update_users/:id", userController.UpdateOneUserController);
  router.put("/update_driver", userController.UpdateDriverUserController);
  // router.post("/create_staff", userController.CreateStaffController);


  router.post("/create_route", routeController.CreateRouteController);
  router.put("/update_route/:id", routeController.UpdateRouteController);
  router.get("/get_all_routes", routeController.GetAllRoutesController);
  router.delete("/delete_route/:id", routeController.DeleteRouteController);
  router.get("/get_all_schedule", routeController.GetAllScheduleController);
  router.get("/get_route_id", routeController.GetRoutesIdController);


  


  router.post("/create_truck", truckController.CreateTruckController);
  router.put("/update_truck/:id", truckController.UpdateTruckController);
  router.get("/get_all_trucks", truckController.GetAllTrucksController);
  router.get("/get_trucks/:company", truckController.GetAllTrucksCompanyController);
  router.delete("/delete_truck/:id", truckController.DeleteTruckController);
  

  return router;
}

export default routes;

