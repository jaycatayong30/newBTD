import {atom} from "jotai";

export const routesAtom = atom<any>({});
export const submitAtom = atom<boolean>(false)
export const emergencyAtom = atom<boolean>(false)
export {useAtom, useSetAtom} from "jotai";
export const viewTruck = atom<any>({})
export const submitFeedback = atom<boolean>(false)

export const codeAtom = atom<string>("")
export const csvData = atom<any>([])

 