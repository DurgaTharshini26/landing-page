import { ReactNode } from "react";

interface ButtonProps {
  children: ReactNode;
  variant?: "primary" | "secondary";
  className?: string;
}

export default function Button({ 
  children, 
  variant = "primary",
  className = "" 
}: ButtonProps) {
  const baseStyles = "px-5 py-2.5 rounded-md text-sm font-medium transition-all duration-200";
  
  const variants = {
    primary: "bg-[rgb(var(--color-primary))] text-white hover:bg-[rgb(var(--color-primary-dark))] hover:shadow-lg",
    secondary: "bg-white text-[rgb(var(--color-primary))] border-2 border-[rgb(var(--color-primary))] hover:bg-[rgb(var(--color-primary))] hover:text-white"
  };

  return (
    <button className={`${baseStyles} ${variants[variant]} ${className}`}>
      {children}
    </button>
  );
}