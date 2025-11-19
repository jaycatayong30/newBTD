import { modalState, useAtom, universalState } from "@/helper/atoms";
 
const useModalOpener = () => {
  const [modalAtrributes, setModalAtrributes] = useAtom(modalState);
  const [data, setData] = useAtom<any>(universalState);

  const openAndCloseModal = (id: string, data? : any) => {
    setModalAtrributes((prev) => ({
      whatModal: id,
      isOpen: !prev.isOpen,
    }));

    setData(data);
  };



  return { openAndCloseModal, modalAtrributes, data };
};

export default useModalOpener;
