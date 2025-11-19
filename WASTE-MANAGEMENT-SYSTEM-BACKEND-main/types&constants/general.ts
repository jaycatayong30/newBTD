export type UserType = {
  id: string;
  name: string;
  employee_id: string;
  email: string;
  password: string;
  role: string
  phone: string;
  performace: string;
  position: string
  last_active: string;
  code: string;
  code_expiry_start: string;
  assigned_route: [string];
  assigned_truck: [string];
  schedule: [string];
  effeciency: string;
  status: string;
  birthday: string;
  address: string;
  barangay: string;
  emergency_email: string;
  emergency_num: string;
  experience: string;
  license_no: string;
  isPending: boolean;
  truck_company: string;

};
export type AuthCredentials = Pick<UserType, "email" | "password" | "phone">;


export type RouteType = { 
    route_id : string;
    route : string;
    driver : string;
    assigned_route : [{name : string, pin_point : [{latitude : string, longitude : string}]}];
    schedule : string[];
    time : {start : string, end : string};
    efficiency : string;
    status : string;
    assigned_driver : string;
    assigned_truck : string;
    
}
 
export type TruckType = {
    employee_id : string;
    assigned_driver : string;
    license_no : string;
    experience : string;
    truck_model : string;
    assigned_route : [{name : string, pin_point : [string]}];
    max_capacity : string;
    plate_no : string;
    driver_email : string;
    driver_contact : string;
    status : string;
    truck_company : string
}

export type ReportType = { 
    report_id : string;
    assignedTo : string;
    incidentType : string;
    description : string;
    severityLevel : string;
    location : string;
    date : Date;
    image : string[];
    barangay : string;
    status : string;
    staffName : string;
    staffContact : string;
}