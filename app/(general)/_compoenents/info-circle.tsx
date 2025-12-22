import { Info } from "lucide-react";
import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const InfoCircle = ({ desc }: { desc?: string }) => {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="cursor-pointer relative flex items-center justify-center"
    >
      <AnimatePresence>
        {hovered && desc && (
          <motion.div
            key="tooltip"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 6 }}
            transition={{ duration: 0.2, ease: "easeInOut" }}
            className="absolute z-[1000000] text-nowrap w-max max-w-xs px-3 py-2 text-xs text-black bg-gray-200 rounded-md -top-10 left-0  whitespace-normal shadow-lg"
          >
            {desc}
          </motion.div>
        )}
      </AnimatePresence>
      <Info size={15} className="text-gray-600" />
    </div>
  );
};

export default InfoCircle;
