import { useState, useRef } from "react";
import "../styles/components.css";

export default function FileUpload({
    label,
    files = [],
    onChange,
    accept = "*",
    multiple = true,
    maxSize = 10,
}) {
    const [isDragging, setIsDragging] = useState(false);
    const inputRef = useRef(null);

    const formatFileSize = (bytes) => {
        if (bytes < 1024) return bytes + " B";
        if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + " KB";
        return (bytes / (1024 * 1024)).toFixed(2) + " MB";
    };

    const handleFiles = (newFiles) => {
        const validFiles = Array.from(newFiles).filter(
            (file) => file.size <= maxSize * 1024 * 1024
        );

        // Convert to base64 for localStorage storage
        validFiles.forEach((file) => {
            const reader = new FileReader();
            reader.onload = (e) => {
                const fileData = {
                    id: Date.now() + Math.random(),
                    name: file.name,
                    size: file.size,
                    type: file.type,
                    data: e.target.result,
                };
                onChange([...files, fileData]);
            };
            reader.readAsDataURL(file);
        });
    };

    const handleDrop = (e) => {
        e.preventDefault();
        setIsDragging(false);
        handleFiles(e.dataTransfer.files);
    };

    const handleDragOver = (e) => {
        e.preventDefault();
        setIsDragging(true);
    };

    const handleDragLeave = () => {
        setIsDragging(false);
    };

    const removeFile = (id) => {
        onChange(files.filter((f) => f.id !== id));
    };

    const getFileIcon = (type) => {
        if (type.startsWith("image/")) return "bi-file-image";
        if (type.startsWith("video/")) return "bi-file-play";
        if (type.includes("pdf")) return "bi-file-pdf";
        if (type.includes("word") || type.includes("document")) return "bi-file-word";
        if (type.includes("excel") || type.includes("spreadsheet")) return "bi-file-excel";
        return "bi-file-earmark";
    };

    return (
        <div className="form-field">
            {label && <label className="form-label">{label}</label>}

            <div
                className={`file-upload-area ${isDragging ? "drag-over" : ""}`}
                onDrop={handleDrop}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onClick={() => inputRef.current?.click()}
            >
                <div className="file-upload-icon">
                    <i className="bi bi-cloud-arrow-up"></i>
                </div>
                <div className="file-upload-text">
                    Drag & drop files here, or click to browse
                </div>
                <div className="file-upload-hint">
                    Max file size: {maxSize}MB
                </div>

                <input
                    ref={inputRef}
                    type="file"
                    accept={accept}
                    multiple={multiple}
                    style={{ display: "none" }}
                    onChange={(e) => handleFiles(e.target.files)}
                />
            </div>

            {files.length > 0 && (
                <div className="file-list">
                    {files.map((file) => (
                        <div key={file.id} className="file-item">
                            <div
                                className={`file-item-icon ${file.type.startsWith("image/") ? "image-preview" : ""
                                    }`}
                                style={
                                    file.type.startsWith("image/")
                                        ? { backgroundImage: `url(${file.data})` }
                                        : {}
                                }
                            >
                                {!file.type.startsWith("image/") && (
                                    <i className={`bi ${getFileIcon(file.type)}`}></i>
                                )}
                            </div>

                            <div className="file-item-info">
                                <div className="file-item-name">{file.name}</div>
                                <div className="file-item-size">{formatFileSize(file.size)}</div>
                            </div>

                            <button
                                type="button"
                                className="file-item-remove"
                                onClick={() => removeFile(file.id)}
                            >
                                <i className="bi bi-trash"></i>
                            </button>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
