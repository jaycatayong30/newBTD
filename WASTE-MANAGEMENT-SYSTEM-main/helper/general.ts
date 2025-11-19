import { twMerge } from "tailwind-merge";
import "toastify-js/src/toastify.css";
import Toastify from "toastify-js";

export function cn(...inputs: string[]) {
  return twMerge(inputs);
}

export const regex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

export const dateFormatter = (date: any) => {
  const options: any = {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  };
  return new Date(date).toLocaleDateString("en-US", options);
};

export const toast = (message: any) => {
  Toastify({
    text: message,
    duration: 3000,
    gravity: "top",
    position: "right",
    className: "toastify",
    stopOnFocus: true,
    style: {
      background: "#1c4fd4",
    },
  }).showToast();
};

export const exportToCSV = (data: any[], filename: string) => {
  if (!data || data.length === 0) {
    console.error("No data to export");
    return;
  }

  const headers = Object.keys(data[0]).join(",");

  const rows = data.map((obj) =>
    Object.values(obj)
      .map((value) => {
        if (typeof value === "object" && value !== null) {
          return `"${JSON.stringify(value).replace(/"/g, '""')}"`;
        }
        return `"${String(value).replace(/"/g, '""')}"`;
      })
      .join(",")
  );

  const csvString = [headers, ...rows].join("\n");

  const blob = new Blob([csvString], { type: "text/csv;charset=utf-8;" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.setAttribute("download", `${filename}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

export const handleConfirm = () => {
  const userConfirmed = confirm("Are you sure you want to proceed?");

  return userConfirmed;
};



export const  generatePassword = () => {
  const upper = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  const lower = "abcdefghijklmnopqrstuvwxyz";
  const numbers = "0123456789";
  const symbols = "!@#$%^&*()_+~`|}{[]:;?><,./-=";
 
  const oneUpper = upper[Math.floor(Math.random() * upper.length)];
  const oneNumber = numbers[Math.floor(Math.random() * numbers.length)];
  const oneSymbol = symbols[Math.floor(Math.random() * symbols.length)];

 
  const allChars = upper + lower + numbers + symbols;
  let password = oneUpper + oneNumber + oneSymbol;

  while (password.length < 8) {
    password += allChars[Math.floor(Math.random() * allChars.length)];
  }
 
  return password
    .split("")
    .sort(() => Math.random() - 0.5)
    .join("");
}