import React from "react";
import { classNames } from "utils/classname";

export interface ButtonProps {
  title: string;
  onClick: React.MouseEventHandler<HTMLButtonElement>;
  className?: string;
  active?: boolean;
}
const Button: React.FC<ButtonProps> = ({
  title,
  className,
  onClick,
  active = true,
}) => {
  return (
    <button
      onClick={onClick}
      className={classNames(
        `${className} text-base px-2 rounded-[5px]`,
        active
          ? "bg-primary text-white font-semibold hover:brightness-125"
          : "bg-gray-200 text-black hover:bg-primary hover:text-white font-semibold"
      )}
    >
      {title}
    </button>
  );
};

export default Button;
