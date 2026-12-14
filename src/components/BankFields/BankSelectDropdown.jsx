import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import styles from "./BankFields.module.css";
import { fetchAllIndianBanks } from "../../utils/bankApi";

const MAX_RENDERED_OPTIONS = 250;

const BankSelectDropdown = ({
  id = "bank-name",
  value = "",
  onChange,
  readOnly = false,
  placeholder = "Select Bank Name",
}) => {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [banks, setBanks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [loadError, setLoadError] = useState("");

  const wrapperRef = useRef(null);
  const searchInputRef = useRef(null);

  const loadBanks = useCallback(async () => {
    setLoading(true);
    setLoadError("");
    try {
      const list = await fetchAllIndianBanks();
      setBanks(list);
    } catch (error) {
      setLoadError(error?.message || "Could not load banks list");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (readOnly && open) {
      setOpen(false);
      setSearch("");
    }
  }, [readOnly, open]);

  useEffect(() => {
    if (!open) return;

    if (banks.length === 0 && !loading) {
      loadBanks();
    }

    const handleClickOutside = (event) => {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target)) {
        setOpen(false);
      }
    };

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    window.addEventListener("keydown", handleKeyDown);
    searchInputRef.current?.focus();

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, banks.length, loading, loadBanks]);

  const filteredBanks = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return banks;
    return banks.filter(
      (bank) =>
        bank.name.toLowerCase().includes(query) ||
        bank.codes.some((code) => code.toLowerCase().includes(query))
    );
  }, [banks, search]);

  const visibleBanks = useMemo(
    () => filteredBanks.slice(0, MAX_RENDERED_OPTIONS),
    [filteredBanks]
  );

  const hasExactMatch = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return true;
    return banks.some((bank) => bank.name.toLowerCase() === query);
  }, [banks, search]);

  const handleSelect = (bankName) => {
    onChange?.(bankName);
    setOpen(false);
    setSearch("");
  };

  return (
    <div className={styles.dropdownWrapper} ref={wrapperRef}>
      <button
        id={id}
        type="button"
        className={`${styles.dropdownTrigger} ${
          readOnly ? styles.dropdownReadOnly : ""
        } ${open ? styles.dropdownOpen : ""}`}
        onClick={() => {
          if (readOnly) return;
          setOpen((prev) => !prev);
        }}
        aria-haspopup="listbox"
        aria-expanded={!readOnly && open}
        aria-disabled={readOnly}
      >
        <span className={value ? styles.selectedText : styles.placeholderText}>
          {value || placeholder}
        </span>
        {!readOnly && (
          <svg
            className={`${styles.chevronIcon} ${open ? styles.chevronRotated : ""}`}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <polyline points="6 9 12 15 18 9" />
          </svg>
        )}
      </button>

      {!readOnly && open && (
        <div className={styles.dropdownMenu} role="listbox" aria-label="Banks List">
          <div className={styles.searchBox}>
            <input
              ref={searchInputRef}
              type="text"
              placeholder="Search bank name or code (e.g. HDFC, SBIN, ICICI)..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className={styles.searchInput}
            />
          </div>

          {!loading && !loadError && banks.length > 0 && (
            <div className={styles.optionsMeta}>
              {filteredBanks.length === banks.length
                ? `Showing ${visibleBanks.length} of ${banks.length} Indian banks — type to search`
                : `Found ${filteredBanks.length} matching bank${
                    filteredBanks.length === 1 ? "" : "s"
                  }${
                    filteredBanks.length > MAX_RENDERED_OPTIONS
                      ? ` (showing first ${MAX_RENDERED_OPTIONS})`
                      : ""
                  }`}
            </div>
          )}

          <div className={styles.optionsList}>
            {loading ? (
              <div className={styles.statusMessage}>Loading banks from directory...</div>
            ) : loadError ? (
              <div className={styles.errorMessage}>
                <span>{loadError}</span>
                <button
                  type="button"
                  className={styles.retryBtn}
                  onClick={loadBanks}
                >
                  Retry
                </button>
              </div>
            ) : visibleBanks.length > 0 ? (
              visibleBanks.map((bank) => {
                const isSelected =
                  String(value || "").trim().toLowerCase() ===
                  bank.name.toLowerCase();
                return (
                  <button
                    key={bank.name}
                    type="button"
                    role="option"
                    aria-selected={isSelected}
                    className={`${styles.optionItem} ${
                      isSelected ? styles.optionSelected : ""
                    }`}
                    onClick={() => handleSelect(bank.name)}
                  >
                    <span>{bank.name}</span>
                    <span className={styles.optionRight}>
                      {bank.codes[0] && (
                        <span className={styles.bankCodeTag}>{bank.codes[0]}</span>
                      )}
                      {isSelected && <span className={styles.selectedCheck}>✓</span>}
                    </span>
                  </button>
                );
              })
            ) : (
              <div className={styles.statusMessage}>
                No matching bank found in directory
              </div>
            )}

            {search.trim() && !hasExactMatch && (
              <button
                type="button"
                className={styles.customOption}
                onClick={() => handleSelect(search.trim())}
              >
                Use &ldquo;{search.trim()}&rdquo;
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default BankSelectDropdown;
