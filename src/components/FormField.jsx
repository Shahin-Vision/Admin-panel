import "../styles/components.css";

export default function FormField({
    label,
    name,
    value,
    onChange,
    type = "text",
    required = false,
    error = "",
    placeholder = "",
    disabled = false,
    as = "input", // 'input' or 'textarea'
    rows = 3,
}) {
    const Component = as;

    return (
        <div className="form-field">
            <label className="form-label">
                {label}
                {required && <span className="required-asterisk">*</span>}
            </label>

            <Component
                type={as === "input" ? type : undefined}
                className={`form-control ${error ? "is-invalid" : ""}`}
                name={name}
                value={value}
                onChange={onChange}
                placeholder={placeholder}
                disabled={disabled}
                rows={as === "textarea" ? rows : undefined}
            />

            {error && (
                <div className="error-message">
                    <i className="bi bi-exclamation-circle"></i>
                    {error}
                </div>
            )}
        </div>
    );
}
