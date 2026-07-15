import { v2 as cloudinary } from "cloudinary"
import { readFileSync } from "fs"

// Load env
const envContent = readFileSync(".env", "utf-8")
for (const line of envContent.split("\n")) {
  const trimmed = line.trim()
  if (trimmed && !trimmed.startsWith("#")) {
    const eqIdx = trimmed.indexOf("=")
    if (eqIdx > 0) {
      const key = trimmed.slice(0, eqIdx).trim()
      const value = trimmed.slice(eqIdx + 1).trim()
      process.env[key] = value
    }
  }
}

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
  secure: true,
})

console.log("=== Cloud Name:", process.env.CLOUDINARY_CLOUD_NAME)
console.log("")

// Test cases for download URL generation
const testCases = [
  { name: "PDF (image resource)", publicId: "ai-agency-os/general/test123", resourceType: "image", format: "pdf" },
  { name: "PDF (raw resource)", publicId: "ai-agency-os/general/test123", resourceType: "raw", format: "pdf" },
  { name: "DOCX (raw)", publicId: "ai-agency-os/general/test123", resourceType: "raw", format: "docx" },
  { name: "TXT (raw)", publicId: "ai-agency-os/general/test123", resourceType: "raw", format: "txt" },
  { name: "ZIP (raw)", publicId: "ai-agency-os/general/test123", resourceType: "raw", format: "zip" },
  { name: "JPG (image)", publicId: "ai-agency-os/general/test123", resourceType: "image", format: "jpg" },
  { name: "PNG (image)", publicId: "ai-agency-os/general/test123", resourceType: "image", format: "png" },
  { name: "MP4 (video)", publicId: "ai-agency-os/general/test123", resourceType: "video", format: "mp4" },
  { name: "PDF (image, empty format)", publicId: "ai-agency-os/general/test123", resourceType: "image", format: "" },
  { name: "TXT (raw, empty format)", publicId: "ai-agency-os/general/test123", resourceType: "raw", format: "" },
]

console.log("=== Download URLs (with fl_attachment) ===")
for (const tc of testCases) {
  const url = cloudinary.url(tc.publicId, {
    resource_type: tc.resourceType,
    type: "upload",
    format: tc.format || undefined,
    secure: true,
    sign_url: false,
    access_control: [{ access_type: "anonymous" }],
    transformation: [{ flags: "attachment" }],
  })
  console.log(`\n${tc.name}:`)
  console.log(`  URL: ${url}`)
}

console.log("\n=== Preview URLs (no transformation) ===")
for (const tc of testCases) {
  const url = cloudinary.url(tc.publicId, {
    resource_type: tc.resourceType,
    type: "upload",
    format: tc.format || undefined,
    secure: true,
    sign_url: false,
    access_control: [{ access_type: "anonymous" }],
  })
  console.log(`\n${tc.name}:`)
  console.log(`  URL: ${url}`)
}

// Test what the SDK does with version in URL
console.log("\n=== SDK URL with version ===")
const pdfUrl = cloudinary.url("ai-agency-os/general/test123", {
  resource_type: "image",
  type: "upload",
  format: "pdf",
  secure: true,
  version: 1234567890,
})
console.log("PDF with version:", pdfUrl)

// Test public_id with extension
console.log("\n=== Public IDs with extensions ===")
const testsWithExt = [
  { name: "PDF with ext in publicId", publicId: "ai-agency-os/general/123_test.pdf", resourceType: "image", format: "pdf" },
  { name: "PDF with ext in publicId, no format", publicId: "ai-agency-os/general/123_test.pdf", resourceType: "image", format: "" },
  { name: "PDF with ext in publicId, raw", publicId: "ai-agency-os/general/123_test.pdf", resourceType: "raw", format: "" },
]
for (const tc of testsWithExt) {
  const url = cloudinary.url(tc.publicId, {
    resource_type: tc.resourceType,
    type: "upload",
    format: tc.format || undefined,
    secure: true,
    sign_url: false,
    access_control: [{ access_type: "anonymous" }],
    transformation: [{ flags: "attachment" }],
  })
  console.log(`\n${tc.name}:`)
  console.log(`  URL: ${url}`)
}
