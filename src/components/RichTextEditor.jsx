import { useRef, useState, useEffect } from "react";
import "../styles/components.css";

export default function RichTextEditor({
    label,
    value = "",
    onChange,
    placeholder = "Enter text...",
    required = false,
}) {
    const editorRef = useRef(null);
    const [activeFormats, setActiveFormats] = useState([]);

    useEffect(() => {
        if (editorRef.current && editorRef.current.innerHTML !== value) {
            editorRef.current.innerHTML = value;
        }
    }, [value]);

    const execCommand = (command, value = null) => {
        document.execCommand(command, false, value);
        updateActiveFormats();
        handleInput();
    };

    const updateActiveFormats = () => {
        const formats = [];
        if (document.queryCommandState("bold")) formats.push("bold");
        if (document.queryCommandState("italic")) formats.push("italic");
        if (document.queryCommandState("underline")) formats.push("underline");
        if (document.queryCommandState("insertUnorderedList")) formats.push("ul");
        if (document.queryCommandState("insertOrderedList")) formats.push("ol");
        setActiveFormats(formats);
    };

    const handleInput = () => {
        if (editorRef.current) {
            onChange(editorRef.current.innerHTML);
        }
    };

    const isActive = (format) => activeFormats.includes(format);

    return (
        <div className="form-field">
            {label && (
                <label className="form-label">
                    {label}
                    {required && <span className="required-asterisk">*</span>}
                </label>
            )}

            <div className="rich-text-editor">
                <div className="rich-text-toolbar">
                    <button
                        type="button"
                        className={isActive("bold") ? "active" : ""}
                        onClick={() => execCommand("bold")}
                        title="Bold"
                    >
                        <i className="bi bi-type-bold"></i>
                    </button>

                    <button
                        type="button"
                        className={isActive("italic") ? "active" : ""}
                        onClick={() => execCommand("italic")}
                        title="Italic"
                    >
                        <i className="bi bi-type-italic"></i>
                    </button>

                    <button
                        type="button"
                        className={isActive("underline") ? "active" : ""}
                        onClick={() => execCommand("underline")}
                        title="Underline"
                    >
                        <i className="bi bi-type-underline"></i>
                    </button>

                    <span style={{ width: 1, background: "#e5e7eb", margin: "0 8px" }}></span>

                    <button
                        type="button"
                        className={isActive("ul") ? "active" : ""}
                        onClick={() => execCommand("insertUnorderedList")}
                        title="Bullet List"
                    >
                        <i className="bi bi-list-ul"></i>
                    </button>

                    <button
                        type="button"
                        className={isActive("ol") ? "active" : ""}
                        onClick={() => execCommand("insertOrderedList")}
                        title="Numbered List"
                    >
                        <i className="bi bi-list-ol"></i>
                    </button>

                    <span style={{ width: 1, background: "#e5e7eb", margin: "0 8px" }}></span>

                    <button
                        type="button"
                        onClick={() => execCommand("formatBlock", "h3")}
                        title="Heading"
                    >
                        <i className="bi bi-type-h3"></i>
                    </button>

                    <button
                        type="button"
                        onClick={() => execCommand("removeFormat")}
                        title="Clear Formatting"
                    >
                        <i className="bi bi-eraser"></i>
                    </button>
                </div>

                <div
                    ref={editorRef}
                    className="rich-text-content"
                    contentEditable
                    data-placeholder={placeholder}
                    onInput={handleInput}
                    onMouseUp={updateActiveFormats}
                    onKeyUp={updateActiveFormats}
                ></div>
            </div>
        </div>
    );
}
