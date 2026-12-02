"use client";

import { useTheme } from "next-themes";
import { Toaster as Sonner, type ToasterProps } from "sonner";

import {
  FaCheckCircle,
  FaInfoCircle,
  FaExclamationTriangle,
  FaTimesCircle,
  FaSpinner,
} from "react-icons/fa";
const Toaster = ({ ...props }: ToasterProps) => {
  const { theme = "system" } = useTheme();

  return (
    <Sonner
      icons={{
        success: <FaCheckCircle className="size-4" />,
        info: <FaInfoCircle className="size-4" />,
        warning: <FaExclamationTriangle className="size-4" />,
        error: <FaTimesCircle className="size-4" />,
        loading: <FaSpinner className="size-4 animate-spin" />,
      }}
    />
  );
};

export { Toaster };
