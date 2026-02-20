<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Image Tool - Compress & Convert</title>
    <link rel="stylesheet" href="styles.css">
    <script src="https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js"></script>
</head>
<body>
    <div class="container">
        <h1>Image Compressor & Converter</h1>

        <div class="upload-section">
            <label for="image-upload" class="upload-label">
                📸 Choose images (multiple supported)
                <input type="file" id="image-upload" accept="image/*" multiple>
            </label>
        </div>

        <div id="thumbnail-section" class="thumbnail-section hidden">
            <h3>Selected Images</h3>
            <div id="thumbnail-grid" class="thumbnail-grid"></div>
        </div>

        <div class="controls-section">
            <div class="control-group">
                <label for="quality">Compression Quality:</label>
                <input type="range" id="quality" min="1" max="100" value="85">
                <span id="quality-value">85%</span>
            </div>

            <div class="control-group">
                <label for="format">Output Format:</label>
                <select id="format">
                    <option value="jpeg">JPEG</option>
                    <option value="png">PNG</option>
                    <option value="webp">WebP</option>
                </select>
            </div>
        </div>

        <div class="actions-section">
            <button id="process-btn" disabled>Process Images</button>
        </div>

        <div class="download-section">
            <button id="download-pdf-btn" disabled>📄 Download as PDF</button>
            <button id="download-individual-btn" disabled>📦 Download Individual Files</button>
            <div id="file-info"></div>
        </div>
    </div>

    <script src="script.js"></script>
</body>
</html>