import { useState } from "react";
import useStore from "./Store";

const SearchSection = () => {
  const { setSearch, setCate, setPage } = useStore();
  const [value, setValue] = useState("");

  const handleSearch = () => {
    setSearch(value);
    setCate("");
    setPage(40);
  };

  return (
    <div className="SearchSection">
      <div className="Seach-">
        <img
          src="https://img.icons8.com/?size=512&id=aROEUCBo74Il&format=png"
          className="search-icon"
        />
        <input
          id="SearchBox"
          placeholder="Look for any book"
          onKeyUp={(e) => (e.key === "Enter" ? handleSearch() : 0)}
          onChange={(e) => setValue(e.target.value)}
          type="text"
          className="Search-Box"
        />
      </div>
    </div>
  );
};

export default SearchSection;
