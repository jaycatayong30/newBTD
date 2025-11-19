import { RouteType } from "../types&constants/general";
import { supabase } from "../supabase/supabase";

export default class RouteService {
  async GetAllRoutesService(): Promise<{ status: string; data?: RouteType }> {
    const { data, error }: any = await supabase.from("routes").select("*");

    if (error) {
      return { status: error.details };;
    }

    if (data.length <= 0) {
      return { status: "No route found" };
    }

    return data;
  }

 

async CreateRouteService(route: RouteType): Promise<{ status: string }> {
  const { error } = await supabase
    .from("routes")
    .insert([route]);

  if (error) {
    return { status: error.details };;
  }

  return { status: "Route created successfully" };
}

async GetRouteIdService(): Promise<{ data?: any, status?: string }> {
  const {data, error } : any = await supabase
    .from("routes")
    .select("route_id")

  if (error) {
    return { status: error.details };;
  }

  return data
}


  async DeleteRouteService(
    id: string | undefined
  ): Promise<{ status: string }> {
    const { error } = await supabase
      .from("routes")
      .delete()
      .eq("id", id);

    if (error) {
      return { status: error.details };;
    }

    return { status: "Route deleted successfully" };
  }

  async UpdateOneRouteService(
    id: string | undefined,
    route: RouteType
  ): Promise<{ status: string }> {

    const { error } = await supabase
      .from("routes")
      .update([route])
      .eq("id", id);

    if (error) {
      return { status: error.details };;
    }
 

    return { status: "Route updated successfully" };
  }

  async GetAllScheduleService(): Promise<{ status: string; data?: RouteType }> {
    const { data, error }: any = await supabase
      .from("routes")
      .select('time,assigned_driver,assigned_truck,schedule,route');

    if (error) {
      return { status: error.details };;
    }

    if (data.length <= 0) {
      return { status: "No schedule found" };
    }

    return data;
  }
}
