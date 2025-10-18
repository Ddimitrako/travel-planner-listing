import React, { FC } from "react";
import twFocusClass from "utils/twFocusClass";

export interface PaginationProps {
  className?: string;
  page?: number;
  pageSize?: number;
  total?: number;
  onChange?: (page: number) => void;
}

const range = (start: number, end: number) =>
  Array.from({ length: end - start + 1 }, (_, i) => start + i);

const Pagination: FC<PaginationProps> = ({ className = "", page = 1, pageSize = 20, total = 0, onChange }) => {
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const current = Math.min(Math.max(1, page), totalPages);

  const pagesToShow = () => {
    const maxButtons = 7;
    if (totalPages <= maxButtons) return range(1, totalPages);
    const left = Math.max(1, current - 2);
    const right = Math.min(totalPages, left + maxButtons - 1);
    return range(left, right);
  };

  const renderBtn = (label: string | number, active = false, disabled = false, targetPage?: number) => {
    const clsActive = active ? "bg-primary-6000 text-white" : "bg-white hover:bg-neutral-100 border border-neutral-200 text-neutral-6000 dark:text-neutral-400 dark:bg-neutral-900 dark:hover:bg-neutral-800 dark:border-neutral-700";
    return (
      <button
        key={String(label)}
        disabled={disabled}
        onClick={() => targetPage && onChange && onChange(targetPage)}
        className={`inline-flex w-11 h-11 items-center justify-center rounded-full ${clsActive} disabled:opacity-50 ${twFocusClass()}`}
      >
        {label}
      </button>
    );
  };

  return (
    <nav className={`nc-Pagination inline-flex space-x-1 text-base font-medium ${className}`}>
      {renderBtn("Prev", false, current <= 1, current - 1)}
      {pagesToShow().map((p) => renderBtn(String(p), p === current, false, p))}
      {renderBtn("Next", false, current >= totalPages, current + 1)}
    </nav>
  );
};

export default Pagination;
