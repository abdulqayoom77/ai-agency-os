import { v2 as cloudinary } from "cloudinary"
import { readFileSync } from "fs"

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

const tests = [
  { name: "PDF with access_control + format", id: "ai-agency-os/general/test123", rt: "image", fmt: "pdf", ac: true },
  { name: "PDF NO access_control + format", id: "ai-agency-os/general/test123", rt: "image", fmt: "pdf", ac: false },
  { name: "PDF with access_control NO format", id: "ai-agency-os/general/test123", rt: "image", fmt: "", ac: true },
  { name: "PDF NO access_control NO format", id: "ai-agency-os/general/test123", rt: "image", fmt: "", ac: false },
  { name: "DOCX with access_control", id: "ai-agency-os/general/test123", rt: "raw", fmt: "docx", ac: true },
  { name: "DOCX NO access_control", id: "ai-agency-os/general/test123", rt: "raw", fmt: "docx", ac: false },
  { name: "ZIP NO access_control", id: "ai-agency-os/general/test123", rt: "raw", fmt: "zip", ac: false },
]

for (const t of tests) {
  const opts = {
    resource_type: t.rt,
    type: "upload",
    format: t.fmt || undefined,
    secure: true,
    sign_url: false,
    transformation: [{ flags: "attachment" }],
  }
  if (t.ac) {
    opts.access_control = [{ access_type: "anonymous" }]
  }
  const url = cloudinary.url(t.id, opts)
  console.log(`${t.name}:`)
  console.log(`  ${url}`)
  console.log("")
}
