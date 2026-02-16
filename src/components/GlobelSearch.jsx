import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { getCompanies } from "../api/company.api";
import "../styles/components.css";

export default function GlobalSearch({ show, onClose }) {
    const [query, setQuery] = useState("");
    const [results, setResults] = useState({ companies: [], activities: [] });
    const [loading, setLoading] = useState(false);
    const inputRef = useRef(null);
    const navigate = useNavigate();

    useEffect(() => {
        if (show && inputRef.current) {
            inputRef.current.focus();
        }
    }, [show]);

    useEffect(() => {
        const search = async () => {
            if (query.trim().length < 2) {
                setResults({ companies: [], activities: [] });
                return;
            }

            setLoading(true);
            try {
                const companies = await getCompanies();
                const q = query.toLowerCase();

                // Search companies
                const matchedCompanies = companies.filter(
                    (c) =>
                        c.name?.toLowerCase().includes(q) ||
                        c.email?.toLowerCase().includes(q) ||
                        c.city?.toLowerCase().includes(q) ||
                        (Array.isArray(c.owners) && c.owners.some((o) => o.toLowerCase().includes(q))) ||
                        c.owner?.toLowerCase().includes(q)
                ).slice(0, 5);

                // Search activities across all companies
                const matchedActivities = [];
                companies.forEach((company) => {
                    if (company.activity) {
                        company.activity.forEach((act) => {
                            if (
                                act.text?.toLowerCase().includes(q) ||
                                act.title?.toLowerCase().includes(q) ||
                                act.owner?.toLowerCase().includes(q)
                            ) {
                                matchedActivities.push({
                                    ...act,
                                    companyId: company.id,
                                    companyName: company.name,
                                });
                            }
                        });
                    }
                });

                setResults({
                    companies: matchedCompanies,
                    activities: matchedActivities.slice(0, 5),
                });
            } catch (err) {
                console.error("Search error:", err);
            } finally {
                setLoading(false);
            }
        };

        const debounce = setTimeout(search, 300);
        return () => clearTimeout(debounce);
    }, [query]);

    const handleSelect = (type, item) => {
        if (type === "company") {
            navigate(`/companies/${item.id}`);
        } else if (type === "activity") {
            navigate(`/companies/${item.companyId}`);
        }
        onClose();
        setQuery("");
    };

    if (!show) return null;

    return (
        <div className="global-search-overlay" onClick={onClose}>
            <div className="global-search-modal" onClick={(e) => e.stopPropagation()}>
                <div className="global-search-input">
                    <i className="bi bi-search"></i>
                    <input
                        ref={inputRef}
                        type="text"
                        placeholder="Search companies, activities, owners..."
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                    />
                    {loading && <span className="spinner-border spinner-border-sm"></span>}
                    <button
                        className="btn btn-sm btn-link text-muted"
                        onClick={onClose}
                    >
                        ESC
                    </button>
                </div>

                <div className="global-search-results">
                    {results.companies.length > 0 && (
                        <div className="search-result-group">
                            <div className="search-result-group-title">Companies</div>
                            {results.companies.map((company) => (
                                <div
                                    key={company.id}
                                    className="search-result-item"
                                    onClick={() => handleSelect("company", company)}
                                >
                                    <div
                                        style={{
                                            width: 36,
                                            height: 36,
                                            borderRadius: 8,
                                            background: "#dbeafe",
                                            color: "#1d4ed8",
                                            display: "flex",
                                            alignItems: "center",
                                            justifyContent: "center",
                                            fontWeight: 600,
                                        }}
                                    >
                                        {company.name?.charAt(0).toUpperCase()}
                                    </div>
                                    <div>
                                        <div style={{ fontWeight: 500 }}>{company.name}</div>
                                        <div style={{ fontSize: 12, color: "#6b7280" }}>
                                            {company.city || "No city"} •{" "}
                                            {Array.isArray(company.owners)
                                                ? company.owners.join(", ")
                                                : company.owner || "No owner"}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}

                    {results.activities.length > 0 && (
                        <div className="search-result-group">
                            <div className="search-result-group-title">Activities</div>
                            {results.activities.map((activity) => (
                                <div
                                    key={activity.id}
                                    className="search-result-item"
                                    onClick={() => handleSelect("activity", activity)}
                                >
                                    <div
                                        style={{
                                            width: 36,
                                            height: 36,
                                            borderRadius: 8,
                                            background: "#fef3c7",
                                            color: "#d97706",
                                            display: "flex",
                                            alignItems: "center",
                                            justifyContent: "center",
                                        }}
                                    >
                                        <i className="bi bi-clock-history"></i>
                                    </div>
                                    <div>
                                        <div style={{ fontWeight: 500 }}>
                                            {activity.title || activity.text}
                                        </div>
                                        <div style={{ fontSize: 12, color: "#6b7280" }}>
                                            {activity.companyName} •{" "}
                                            {activity.owner || "No owner"}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}

                    {query.length >= 2 &&
                        results.companies.length === 0 &&
                        results.activities.length === 0 &&
                        !loading && (
                            <div className="text-center text-muted py-4">
                                No results found for "{query}"
                            </div>
                        )}

                    {query.length < 2 && (
                        <div className="text-center text-muted py-4">
                            Type at least 2 characters to search
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
