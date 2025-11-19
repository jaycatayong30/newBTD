import { useAtom, atom, useSetAtom } from "jotai";
export const currentTab = atom<string>("");
 
export const universalState = atom<any>({});
export const modalState = atom<{ whatModal: string; isOpen: boolean }>({
    whatModal : "",
    isOpen: false,
});
export const filterState = atom<any>("");
export const selectedRoute = atom<any>("")

 
export { useAtom, useSetAtom }