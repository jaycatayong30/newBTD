import React from "react";

const EmployeeList = ({ data, filters }: any) => {
  const dateFormatter = (dateString: string) => {
    const options: any = { year: "numeric", month: "long", day: "numeric" };
    return new Date(dateString).toLocaleDateString("en-US", options);
  };

  const colorDeterminer = (percentage: string, status: string) => {
    const percentageValue = parseInt(percentage.replace("%", ""));
    if (percentageValue >= 89 || status == "Active" || status == "High") {
      return "text-green bg-green/20 border border-green w-fit h-fit px-2  rounded-full";
    } else if (
      (percentageValue >= 79 && percentageValue <= 88) ||
      status == "Offline" ||
      status == "Low"
    ) {
      return "text-red bg-red/20 border border-red w-fit h-fit px-2  rounded-full";
    } else if (status == "Pending" || status == "Medium") {
      return "text-orange bg-orange/20 border border-orange w-fit h-fit px-2  rounded-full";
    }
  };

  return (
    <div className="bg-white p-5 w-full rounded-md mt-5 border-dgray/20 border">
      <h1 className="font-semibold text-xl">Employee List</h1>
      <p className="text-lgray text-xs">
        Showing {data.length} of {data.length} employees
      </p>

      <div className="p-5">
        <div className="max-h-[500px] max-2xl:h-[370px] overflow-auto">
          <table className="w-full">
            <thead className="sticky top-0 bg-white">
              <tr className="text-dgray text-sm">
                <th className="text-start font-[400] pb-3">Report ID</th>
                <th className="text-start font-[400] pb-3">Type</th>
                <th className="text-start font-[400] pb-3">Name</th>
                <th className="text-start font-[400] pb-3">Gender/Birthday</th>
                <th className="text-start font-[400] pb-3">Account Created</th>
                <th className="text-start font-[400] pb-3">Status</th>
              </tr>
            </thead>

            <tbody>
              {data
                .filter(
                  (route: any) =>
                    (filters.search === "" ||
                      route?.name
                        .toLowerCase()
                        .includes(filters.search.toLowerCase())) &&
                    (filters.role === "All Roles" ||
                      route?.position
                        .toLowerCase()
                        .includes(filters.role.toLowerCase()))
                )
                .map((route: any, index: any) => (
                  <tr key={index} className="border-b border-dgray/20">
                    <td className="py-4 leading-1">
                      <span className="text-dgray font-medium text-xs font-mono">
                        {route.employee_id}
                      </span>
                    </td>
                    <td className="py-4 leading-1">
                      <span className="text-dgray font-medium text-xs capitalize">
                        {route.position}
                      </span>
                    </td>
                    <td className="text-dgray text-start text-xs py-4">
                      <div className="leading-1">
                        <span className="text-dgray font-medium text-xs">
                          {route.name}
                        </span>
                        <br />
                        <span className="text-llgray font-medium text-xs">
                          {route.email} • {route.phone}{" "}
                        </span>
                      </div>
                    </td>
                    <td className="text-dgray text-start text-xs py-4">
                      <div className="leading-1">
                        <span className="text-dgray font-medium text-xs">
                          {route.gender || "No data"}
                        </span>
                        <br />
                        <span className="text-llgray font-medium text-xs">
                          {route.birthday}
                        </span>
                      </div>
                    </td>
                    <td className={`text-dgray text-start text-xs py-4`}>
                      <span className={`text-llgray font-medium text-xs`}>
                        {dateFormatter(route.created_at)}
                      </span>
                    </td>
                    <td className={`text-dgray text-start text-xs py-4`}>
                      <span className={`${colorDeterminer("", route.status)}`}>
                        {route.status}
                      </span>
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default EmployeeList;
