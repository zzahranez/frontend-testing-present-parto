"use client"

import React, { ReactNode } from "react";

type ModalDetailsProps = {
  isOpen: boolean;
  onClose: () => void;
  children: ReactNode;
};

const ModalDetails: React.FC<ModalDetailsProps> = ({ isOpen, onClose, children }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-30">
      <div className="bg-slate-50 rounded-lg shadow-lg w-[90%] max-w-md mx-4 relative">
        <div className="bg-slate-600 rounded-t-lg p-3">
          <button
            onClick={onClose}
            className="absolute top-2 right-2 text-slate-200 hover:text-white text-lg"
          >
            ✖
          </button>
        </div>
        <div className="p-4 max-h-[75vh] overflow-y-auto">
          {children}
        </div>
      </div>
    </div>
  );
};

export default ModalDetails;