import { FiSearch, FiX } from "react-icons/fi";
import styles from "./SearchBar.module.css";

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

const SearchBar = ({ value, onChange, placeholder = "Zoek films..." }: SearchBarProps) => {
  return (
    <div className={styles.searchbar}>
      <FiSearch className={styles.icon} aria-hidden="true" />
      <input
        type="search"
        className={styles.input}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-label="Zoek films"
      />
      {value && (
        <button className={styles.clear} onClick={() => onChange("")} aria-label="Zoekopdracht wissen">
          <FiX />
        </button>
      )}
    </div>
  );
};

export default SearchBar;
