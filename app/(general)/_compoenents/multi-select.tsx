import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import toastkui from "@/lib/toast-kui";
import { useFetchUserProducts } from "@/app/(handlers)/product/product";
import { useContentStore } from "@/stores/content-store";

// --- Types ---
type Option = { label: string; value: string };
type HandleSelect = (option: Option) => void;

// ---------------------------------------------
// --- MultiSelectSearchKuipid Component ---
// ---------------------------------------------

const MultiSelectSearchKuipid = () => {
  const { content, updateContent } = useContentStore();
  const { data: products, isLoading } = useFetchUserProducts();

  const selectRef = useRef<HTMLDivElement>(null);
  const [showOptionList, setShowOptionList] = useState(false);
  const [selectedOptions, setSelectedOptions] = useState<string[]>([]);
  const [searchTerm, setSearchTerm] = useState("");

  const options: Option[] =
    products?.map((product) => ({
      label: product.name,
      value: product.id.toString(),
    })) || [];

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        selectRef.current &&
        !selectRef.current.contains(event.target as Node)
      ) {
        setShowOptionList(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSelect: HandleSelect = (option) => {
    const isSelected = selectedOptions.includes(option.label);

    // Limit selection to 3 options
    if (selectedOptions.length === 3 && !isSelected) {
      toastkui.error("You can select up to 3 options only.");
      return;
    }

    // Toggle selection
    setSelectedOptions(
      (prev) =>
        isSelected
          ? prev.filter((v) => v !== option.label) // Deselect
          : [...prev, option.label] // Select
    );
    const valueToToggle = option.value;
    let newProductsTagged;
    console.log("PRODUCT", valueToToggle);
    console.log("CONTENTS", content.productsTagged);
    // Check if the value is already in the array
    if (content.productsTagged.includes(valueToToggle)) {
     
      // If it exists, remove it (filter it out)
      newProductsTagged = content.productsTagged.filter(
        (val) => val !== valueToToggle
      );
    } else {

      newProductsTagged = [...content.productsTagged, valueToToggle];
    }

    updateContent({
      ...content,
      productsTagged: newProductsTagged,
    });
    // The store update is now handled by the useEffect hook
  };

  const filteredOptions = options.filter((opt) =>
    opt.label.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div ref={selectRef} className="relative w-full">
      <InputBox
        selectedOptions={selectedOptions}
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        setShowOptionList={setShowOptionList}
        handleSelect={handleSelect}
      />

      <AnimatePresence>
        {showOptionList && (
          <OptionList
            options={filteredOptions}
            selectedOptions={selectedOptions}
            handleSelect={handleSelect}
          />
        )}
      </AnimatePresence>
    </div>
  );
};

export default MultiSelectSearchKuipid;

// ---------------------------------------------
// --- InputBox Component ---
// ---------------------------------------------

const InputBox = ({
  selectedOptions,
  searchTerm,
  setSearchTerm,
  setShowOptionList,
  handleSelect,
}: {
  selectedOptions: string[];
  searchTerm: string;
  setSearchTerm: React.Dispatch<React.SetStateAction<string>>;
  setShowOptionList: React.Dispatch<React.SetStateAction<boolean>>;
  handleSelect: HandleSelect; // 2. FIX: Corrected type
}) => {
  console.log(selectedOptions,"sele");
  return (
    <div className="border border-gray-300 rounded-md px-3 py-2 w-full flex flex-wrap gap-2 items-center focus-within:border-black focus-within:ring-1 focus-within:ring-black cursor-text">
      {selectedOptions.map((option) => (
        <span
          key={option}
          className="bg-gray-100 items-center gap-1 flex text-gray-800 px-2 py-1 rounded-md text-sm"
        >
          {option}
          <X
            size={15}
            className="text-gray-400 cursor-pointer"
            // 3. FIX: Pass the correct object structure to handleSelect for removal
            onClick={() => handleSelect({ label: option, value: option })}
          />
        </span>
      ))}
      <input
        onFocus={() => setShowOptionList(true)}
        type="text"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="flex-1 outline-none text-sm"
        placeholder={selectedOptions.length ? "" : "Select options..."}
      />
    </div>
  );
};

// ---------------------------------------------
// --- OptionList Component ---
// ---------------------------------------------

const OptionList = ({
  options,
  selectedOptions,
  handleSelect,
}: {
  options: Option[];
  selectedOptions: string[];
  handleSelect: HandleSelect; // 4. FIX: Corrected type
}) => {
  return (
    <motion.div
      key="option-list"
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -5 }}
      transition={{ duration: 0.15, ease: "easeOut" }}
      className="absolute flex flex-col gap-1 w-full border border-gray-300 rounded-md mt-1 h-fit max-h-60 overflow-y-auto bg-white shadow-md z-10"
    >
      {options.length > 0 ? (
        options.map((option) => (
          <motion.div
            key={option.value}
            whileTap={{ scale: 0.98 }}
            onClick={() => handleSelect(option)}
            className={`px-3 flex gap-2 items-center py-2 cursor-pointer ${
              selectedOptions.includes(option.value)
                ? "bg-gray-100 text-black font-medium"
                : "hover:bg-gray-50"
            }`}
          >
            <input
              className="w-5 h-5"
              type="checkbox"
              checked={selectedOptions.includes(option.value)}
              // Add onChange to the checkbox to prevent issues, though onClick on the parent handles it
              onChange={() => handleSelect(option)}
              onClick={(e) => e.stopPropagation()} // Prevent double-trigger from parent click
            />{" "}
            {option.label}
          </motion.div>
        ))
      ) : (
        <div className="px-3 py-2 text-gray-500 text-sm">No results found</div>
      )}
    </motion.div>
  );
};
