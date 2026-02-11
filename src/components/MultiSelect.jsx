import { useState, useRef, useEffect } from "react";
import "../styles/components.css";

export default function MultiSelect({
    label,
    options = [],
    value = [],
    onChange,
    placeholder = "Select options...",
    required = false,
    error = "",
}) {
    const [isOpen, setIsOpen] = useState(false);
    const [search, setSearch] = useState("");
    const wrapperRef = useRef(null);

    // Close dropdown on outside click
    useEffect(() => {
        const handleClickOutside = (e) => {
            if (wrapperRef.current && !wrapperRef.current.contains(e.target)) {
                setIsOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    const filteredOptions = options.filter((opt) =>
        opt.toLowerCase().includes(search.toLowerCase())
    );

    const toggleOption = (option) => {
        if (value.includes(option)) {
            onChange(value.filter((v) => v !== option));
        } else {
            onChange([...value, option]);
        }
    };

    const removeOption = (option, e) => {
        e.stopPropagation();
        onChange(value.filter((v) => v !== option));
    };

    return (
        <div className="form-field">
            {label && (
                <label className="form-label">
                    {label}
                    {required && <span className="required-asterisk">*</span>}
                </label>
            )}

            <div className="multi-select-wrapper" ref={wrapperRef}>
                <div
                    className="multi-select-input"
                    onClick={() => setIsOpen(!isOpen)}
                >
                    {value.length === 0 ? (
                        <span className="multi-select-placeholder">{placeholder}</span>
                    ) : (
                        value.map((v) => (
                            <span key={v} className="multi-select-chip">
                                {v}
                                <button onClick={(e) => removeOption(v, e)}>×</button>
                            </span>
                        ))
                    )}
                </div>

                {isOpen && (
                    <div className="multi-select-dropdown">
                        <div className="multi-select-search">
                            <input
                                type="text"
                                placeholder="Search..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                onClick={(e) => e.stopPropagation()}
                            />
                        </div>

                        {filteredOptions.length === 0 ? (
                            <div className="p-3 text-center text-muted">No options found</div>
                        ) : (
                            filteredOptions.map((option) => (
                                <div
                                    key={option}
                                    className={`multi-select-option ${value.includes(option) ? "selected" : ""
                                        }`}
                                    onClick={() => toggleOption(option)}
                                >
                                    <div className="checkbox">
                                        {value.includes(option) && (
                                            <i className="bi bi-check" style={{ fontSize: 12 }}></i>
                                        )}
                                    </div>
                                    {option}
                                </div>
                            ))
                        )}
                    </div>
                )}
            </div>

            {error && (
                <div className="error-message">
                    <i className="bi bi-exclamation-circle"></i>
                    {error}
                </div>
            )}
        </div>
    );
}
