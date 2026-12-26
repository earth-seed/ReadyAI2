import React from "react";
import { Link } from "react-router-dom";

interface CalendlyButtonProps {
  url?: string;
  text?: string;
  className?: string;
  pageSettings?: Record<string, unknown>;
  utm?: Record<string, string>;
  prefill?: Record<string, any>;
}

const CalendlyBtn: React.FC<CalendlyButtonProps> = ({
  url = "/contact",
  text = "Meet ReadyAI",
  className = "bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700",
}) => {
  return (
    <Link to={url} className={className}>
      {text}
    </Link>
  );
};

export default CalendlyBtn;