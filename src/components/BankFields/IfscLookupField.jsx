import React, { useEffect, useRef, useState } from "react";
import styles from "./BankFields.module.css";
import { isValidIndianIfsc, lookupIfscDetails } from "../../utils/bankApi";

const IfscLookupField = ({
  id = "bank-ifsc",
  name = "ifsc",
  value = "",
  onChange,
  onIfscResolved,
  readOnly = false,
  placeholder = "e.g. HDFC0001234",
}) => {
  const [lookupState, setLookupState] = useState({ status: "idle", data: null });
  const hasUserEditedRef = useRef(false);
  const requestIdRef = useRef(0);
  const onIfscResolvedRef = useRef(onIfscResolved);

  useEffect(() => {
    onIfscResolvedRef.current = onIfscResolved;
  }, [onIfscResolved]);

  useEffect(() => {
    const normalized = String(value || "").trim().toUpperCase();

    if (readOnly || !hasUserEditedRef.current) {
      return;
    }

    if (!normalized) {
      setLookupState({ status: "idle", data: null });
      return;
    }

    if (!isValidIndianIfsc(normalized)) {
      setLookupState({ status: "idle", data: null });
      return;
    }

    const currentRequestId = ++requestIdRef.current;
    setLookupState({ status: "loading", data: null });

    const timer = window.setTimeout(async () => {
      try {
        const result = await lookupIfscDetails(normalized);
        if (requestIdRef.current !== currentRequestId) return;

        if (result.status === "found") {
          setLookupState({ status: "found", data: result });
          onIfscResolvedRef.current?.(result);
        } else if (result.status === "not_found") {
          setLookupState({ status: "not_found", data: null });
        } else {
          setLookupState({ status: "idle", data: null });
        }
      } catch {
        if (requestIdRef.current !== currentRequestId) return;
        setLookupState({ status: "error", data: null });
      }
    }, 300);

    return () => window.clearTimeout(timer);
  }, [value, readOnly]);

  const handleInputChange = (event) => {
    hasUserEditedRef.current = true;
    const upper = event.target.value.toUpperCase().replace(/\s+/g, "");
    onChange?.(upper);
  };

  return (
    <div className={styles.ifscWrapper}>
      <div className={styles.ifscInputRow}>
        <input
          id={id}
          name={name}
          type="text"
          className={styles.ifscInput}
          placeholder={placeholder}
          value={value}
          onChange={handleInputChange}
          readOnly={readOnly}
          maxLength={20}
        />
        {!readOnly && lookupState.status === "loading" && (
          <span className={styles.ifscSpinner} aria-label="Looking up IFSC" />
        )}
      </div>

      {!readOnly && lookupState.status === "found" && lookupState.data && (
        <div className={styles.ifscVerified}>
          <strong>{lookupState.data.bank}</strong>
          {lookupState.data.branch ? ` — ${lookupState.data.branch}` : ""}
          {lookupState.data.city || lookupState.data.state
            ? ` (${[lookupState.data.city, lookupState.data.state]
                .filter(Boolean)
                .join(", ")})`
            : ""}
        </div>
      )}

      {!readOnly && lookupState.status === "not_found" && (
        <div className={styles.ifscNotFound}>
          IFSC code not found in RBI directory. Please verify the 11-character IFSC.
        </div>
      )}

      {!readOnly && lookupState.status === "error" && (
        <div className={styles.ifscHint}>
          Unable to verify IFSC right now; you can still enter bank details manually.
        </div>
      )}
    </div>
  );
};

export default IfscLookupField;
