import useModalOpener from "@/hooks/useModalOpener";
import ModalWrapper from "@/components/merger/ModalWrapper";
import { useEffect, useState } from "react";
import supabase from "@/hooks/supabase";

export default function ReportModal() {
  const { openAndCloseModal, data } = useModalOpener();
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [description, setDescription] = useState<string | null>(null);
  useEffect(() => {
    const getData = async () => {
      if (!data) return;

      const { data: row, error } = await supabase
        .from("reports")
        .select("proof_image, description")
        .eq("id", data)
        .single();

        console.log(error)
      if (error) {
        console.log(error);
        return;
      }

      setImageUrl(row?.proof_image ?? null);
      setDescription(row?.description ?? null);
    };

    getData();
  }, [data]);

  return (
    <ModalWrapper>
      <div className="w-fit h-fit scale bg-white rounded-md p-5 shadow-md">
        <h1 className="text-lg">Proof Image</h1>
        <p className="text-sm text-llgray">Proof of incident</p>

        {imageUrl ? (
          <>
            <img
              src={imageUrl}
              className="w-[20rem] h-[20rem] object-cover my-3 rounded-md"
              alt="Proof of incident"
            />
            <h1 className="text-sm text-dgray">Description : {description}</h1>
          </>
        ) : (
          <p className="text-sm text-red-500 text-center">Loading...</p>
        )}

        <div className="mt-4 flex justify-end gap-3 text-xs">
          <button
            onClick={() => openAndCloseModal("")}
            className="bg-dgray text-white px-3 py-1.5 rounded-sm "
          >
            Back
          </button>
        </div>
      </div>
    </ModalWrapper>
  );
}
