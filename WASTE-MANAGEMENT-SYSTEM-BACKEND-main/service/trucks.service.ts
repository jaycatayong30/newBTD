import {supabase} from "../supabase/supabase";
import {TruckType} from "../types&constants/general";

export default class TrucksService {
    async GetAllTrucksService(): Promise<{status: string, data?: any}> {
        const { data, error } : any = await supabase.from("trucks").select("*");

        if (error) {
            return { status: error.details };
        }

        if (data.length <= 0) {
            return {status : "No trucks found"}
        }

       

       return data
    }

      async GetAllTrucksCompanyService(id : string | undefined): Promise<{status: string, data?: any}> {
        const { data, error } : any = await supabase.from("trucks")
        .select("*")
        .eq("truck_company", id);

        if (error) {
            return { status: error.details };
        }

        if (data.length <= 0) {
            return {status : "No trucks found"}
        }

       return data
    }

    async CreateTruckService(truck: TruckType): Promise<{status: string}> {
        const {  error }  = await supabase.from("trucks").insert([truck]);

        if (error) {
            return { status: error.details };
        }

        return {status : "Truck created successfully"} 
    }

    async DeleteTruckService(id: string | undefined): Promise<{status: string}> {
        const { error }  = await supabase.from("trucks").delete().eq("id", id);

        if (error) {
            return { status: error.details }; 
        }

      
        return {status : "Truck deleted successfully"}
    }

    async UpdateTruckService(id: string | undefined, truck: TruckType): Promise<{status: string}> {
        
         const { data } : any  = await supabase.from("trucks").select("truck_model").eq("id", id);

        

        await supabase.from("routes")
        .update([{assigned_truck: truck.truck_model}])
        .eq("assigned_truck", data[0].truck_model);


        const { error }  = await supabase.from("trucks").update(truck).eq("id", id);

        if (error) {
            return {status : "Error updating truck"}
        }

      

        return {status : "Truck updated successfully"}
    }
}