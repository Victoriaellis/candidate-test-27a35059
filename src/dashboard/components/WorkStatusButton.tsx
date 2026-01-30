import { ReactNode } from "react";

type WorkStatusButtonProps = {
  label: string;
  icon: ReactNode;
  isActive: boolean;
  onClick: () => void;
};

export const WorkStatusButton = ({
  label,
  icon,
  isActive,
  onClick,
}: WorkStatusButtonProps) => {
  return (
    <button
      type="button"
      disabled={isActive}
      onClick={onClick}
      aria-pressed={isActive}
      className={[
        "w-full flex gap-3 items-center px-4 py-3 rounded-md text-sm transition-colors",
        isActive
          ? "bg-red-50 border border-red-400 text-red-600"
          : "bg-white text-gray-700 hover:bg-gray-50 hover:text-gray-900",
      ].join(" ")}
    >
      <span
        className={[
          "flex-shrink-0 transition-all duration-150 ease-out",
          isActive
            ? "opacity-100 translate-x-0"
            : "opacity-70 -translate-x-0.5",
        ].join(" ")}
      >
        {icon}
      </span>
      <span>{label}</span>
    </button>
  );
};
