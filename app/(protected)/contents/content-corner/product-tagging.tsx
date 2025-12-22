import InfoCircle from "@/app/(general)/_compoenents/info-circle";
import MultiSelectSearchKuipid from "@/app/(general)/_compoenents/multi-select";
import React from "react";

const ProductTagging = () => {
  return (
    <div className=" w-full">
      <div className="flex gap-1 mb-2 items-center">
        <InfoCircle desc="Select the products related/features to this content. These will appear on the Discover page." />
        <label className="text-sm" htmlFor="">Tag Products</label>
      </div>
      <MultiSelectSearchKuipid/>
    </div>
  );
};

export default ProductTagging;
