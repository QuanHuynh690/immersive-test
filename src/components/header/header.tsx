import { useRef } from "react";
import Button from "../button/button";
interface HeaderProps {
  searchInput: string;
  setSearchInput: React.Dispatch<React.SetStateAction<string>>;
  setSearchTerm: React.Dispatch<React.SetStateAction<string>>;
}
const Header = ({
  searchInput,
  setSearchInput,
  setSearchTerm,
}: HeaderProps) => {
  const inputRef = useRef<HTMLInputElement>(null);
  return (
    <div className="w-full bg-white shadow px-6 py-3 flex items-center justify-between fixed top-0">
      <div className="text-xl font-bold text-primary">Task Management</div>

      <div className="flex items-center w-1/2 max-w-md h-11">
        <div className="relative flex-grow h-full w-full">
          <input
            ref={inputRef}
            type="text"
            placeholder="Search task..."
            className="h-full w-full px-2 border focus:border-none border-gray-200 rounded-l-lg focus:outline-none focus:ring-2 focus:ring-primary"
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
          />
          {searchInput && (
            <button
              onClick={() => {
                setSearchInput("");
                setSearchTerm("");
                inputRef.current?.focus();
              }}
              className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
            >
              ✕
            </button>
          )}
        </div>
        <Button
          title="Search"
          className="rounded-l-none h-full"
          onClick={() => setSearchTerm(searchInput)}
        />
      </div>
    </div>
  );
};

export default Header;
