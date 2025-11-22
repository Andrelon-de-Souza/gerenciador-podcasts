export enum ContentType {
    // JSON / Data
    JSON = "application/json",
    JSONLD = "application/ld+json",
    FORM_URLENCODED = "application/x-www-form-urlencoded",
    FORM_DATA = "multipart/form-data",

    // XML
    XML = "application/xml",
    TEXT_XML = "text/xml",

    // HTML / Text
    HTML = "text/html",
    TEXT = "text/plain",
    CSV = "text/csv",

    // Files / Binary
    OCTET_STREAM = "application/octet-stream",
    PDF = "application/pdf",
    ZIP = "application/zip",

    // Images
    JPEG = "image/jpeg",
    PNG = "image/png",
    GIF = "image/gif",
    SVG = "image/svg+xml",
    WEBP = "image/webp",
    BMP = "image/bmp",
    TIFF = "image/tiff",

    // Audio
    MP3 = "audio/mpeg",
    WAV = "audio/wav",
    OGG_AUDIO = "audio/ogg",

    // Video
    MP4 = "video/mp4",
    WEBM = "video/webm",
    OGG_VIDEO = "video/ogg",
}