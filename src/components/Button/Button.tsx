import React from "react";

type ButtonProps = {
  children: React.ReactNode;
  onClick?: () => void;   // صار اختياري
  variant?: "primary" | "secondary" | "outline";
};

const Button: React.FC<ButtonProps> = ({ children, onClick, variant = "primary" }) => {
  const baseStyles =
    "inline-flex items-center justify-center px-6 py-3 rounded-full font-medium transition-all duration-300 shadow-lg focus:outline-none";

  const variants = {
    primary: "bg-blue-600 text-white hover:bg-blue-700 hover:shadow-xl",
    secondary: "bg-gray-200 text-gray-800 hover:bg-gray-300 hover:shadow-md",
    outline:
      "border border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white hover:shadow-lg",
  };

  return (
    <button onClick={onClick} className={`${baseStyles} ${variants[variant]}`}>
      {children}
    </button>
  );
};

export default Button;
