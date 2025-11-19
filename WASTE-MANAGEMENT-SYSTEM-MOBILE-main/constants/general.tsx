
 
import AntDesign from "@expo/vector-icons/AntDesign";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import FontAwesome6 from '@expo/vector-icons/FontAwesome6';

export const roleDeterminer = (role: string): {
  title: string;
  subtitle: string;
  color: string;
  label: string;
  placeholder: string;
  icon?: React.ReactNode;
  btnColor: "green" | "orange" | "blue";  
} => {
    if (role == "Staff") {
      return {
        title: "Barangay Staff Portal",
        subtitle: "Sign in to report incidents and submit field data",
        color: "#0f9d57",
        label: "Employee ID / Phone Number / Email",
        placeholder: "Enter your employee ID (eg., BRG-1)",
        icon: <AntDesign name="user" size={70} color="white" />,
        btnColor : 'green'
      };
    }

    if (role == "Driver") {
      return {
        title: "Truck Driver Portal",
        subtitle:
          "Sign in to access your route assignments and collection schedules",
        color: "#ea580c",
        label: "Driver ID / Phone Number / Email",
        placeholder: "Enter your Driver ID (eg., DRV-1)",
        icon: <MaterialCommunityIcons name="dump-truck" size={80} color="white" />,
        btnColor : "orange"
      };
    }

    if (role == "Inspector") {
      return {
        title: "Inspector Staff Portal",
        subtitle: "Sign in to access your inspection assignments and reports",
        color: "#1c4fd4",
        label: "Inspector ID / Phone Number / Email",
        placeholder: "Enter your Inspector ID (eg., INS-1)",
        icon: <FontAwesome6 name="user-check" size={45} color="white" />,
        btnColor : "blue"
      };
    }
    return {
      title: "Barangay Staff Portal",
      subtitle: "Sign in to report incidents and submit field data",
      color: "#0f9d57",
      label: "Employee ID",
      placeholder: "Enter your employee ID (eg., BRG-1)",
      icon: <AntDesign name="user" size={70} color="white" />,
       btnColor : "green"
    };
  };