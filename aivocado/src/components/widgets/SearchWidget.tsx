import type { ChangeEvent } from "react";

interface SearchWidgetProps {
  searchCriteria: string;
  onSearchChange: (criteria: ChangeEvent<HTMLInputElement>) => void;
}
const SearchWidget = ({
  searchCriteria,
  onSearchChange,
}: SearchWidgetProps) => {
  return (
    <label className="input w-full">
      <svg
        className="h-[1em] opacity-50 text-white"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
      >
        <g
          strokeLinejoin="round"
          strokeLinecap="round"
          strokeWidth="2.5"
          fill="none"
          stroke="currentColor"
        >
          <circle cx="11" cy="11" r="8"></circle>
          <path d="m21 21-4.3-4.3"></path>
        </g>
      </svg>
      <input
        value={searchCriteria}
        type="search"
        className="grow bg-transparent text-white"
        placeholder="Search"
        onChange={onSearchChange}
      />
    </label>
  );
};

export default SearchWidget;
