import { readFileSync } from "fs"
import crypto from "crypto"

const envContent = readFileSync(".env", "utf-8")
const env = {}
for (const line of envContent.split("\n")) {
  const trimmed = line.trim()
  if (trimmed && !trimmed.startsWith("#")) {
    const eqIdx = trimmed.indexOf("=")
    if (eqIdx > 0) {
      env[trimmed.slice(0, eqIdx).trim()] = trimmed.slice(eqIdx + 1).trim()
    }
  }
}

const CLOUD_NAME = env.CLOUDINARY_CLOUD_NAME
const API_KEY = env.CLOUDINARY_API_KEY
const API_SECRET = env.CLOUDINARY_API_SECRET

const auth = Buffer.from(`${API_KEY}:${API_SECRET}`).toString("base64")

console.log("=== STEP 1: List Cloudinary assets ===")

// Search for all assets in the ai-agency-os folder
const searchUrl = `https://api.cloudinary.com/v1_1/${CLOUD_NAME}/resources/search`
const searchBody = JSON.stringify({
  expression: "folder:ai-agency-os",
  max_results: 50,
})

const searchResp = await fetch(searchUrl, {
  method: "POST",
  headers: {
    Authorization: `Basic ${auth}`,
    "Content-Type": "application/json",
  },
  body: searchBody,
})
const searchData = await searchResp.json()

console.log("Search HTTP Status:", searchResp.status)
console.log("Total resources:", searchData.total_count)

if (searchData.resources) {
  for (const r of searchData.resources) {
    console.log("\n--- Asset ---")
    console.log("  public_id:", r.public_id)
    console.log("  resource_type:", r.resource_type)
    console.log("  type:", r.type)
    console.log("  format:", r.format)
    console.log("  version:", r.version)
    console.log("  bytes:", r.bytes)
    console.log("  width:", r.width)
    console.log("  height:", r.height)
    console.log("  secure_url:", r.secure_url)
    console.log("  access_mode:", r.access_mode)
    console.log("  delivery_type:", r.delivery_type)
    console.log("  created_at:", r.created_at)

    // Test direct access to secure_url
    console.log("\n  Testing secure_url directly...")
    try {
      const resp = await fetch(r.secure_url, { method: "HEAD", redirect: "follow" })
      console.log("  HTTP Status:", resp.status)
      console.log("  Content-Type:", resp.headers.get("content-type"))
      console.log("  Content-Length:", resp.headers.get("content-length"))
      console.log("  X-Cld-Error:", resp.headers.get("x-cld-error"))
    } catch (e) {
      console.log("  ERROR:", String(e))
    }

    // Test download URL with fl_attachment
    const downloadUrl = r.secure_url.replace("/upload/", "/upload/fl_attachment/")
    console.log("\n  Testing download URL (manual fl_attachment):")
    console.log("  URL:", downloadUrl)
    try {
      const resp = await fetch(downloadUrl, { method: "HEAD", redirect: "follow" })
      console.log("  HTTP Status:", resp.status)
      console.log("  Content-Type:", resp.headers.get("content-type"))
      console.log("  Content-Disposition:", resp.headers.get("content-disposition"))
      console.log("  X-Cld-Error:", resp.headers.get("x-cld-error"))
    } catch (e) {
      console.log("  ERROR:", String(e))
    }
  }
}

// Also try listing by resource type
console.log("\n\n=== STEP 2: List by resource type ===")
for (const rt of ["image", "video", "raw"]) {
  const listUrl = `https://api.cloudinary.com/v1_1/${CLOUD_NAME}/resources/${rt}?prefix=ai-agency-os&max_results=20`
  const resp = await fetch(listUrl, {
    headers: { Authorization: `Basic ${auth}` },
  })
  const data = await resp.json()
  console.log("\n" + rt.toUpperCase() + " assets:", data.total_count || 0)
  if (data.resources) {
    for (const r of data.resources) {
      console.log("  -", r.public_id, "(", r.format, r.bytes, "bytes )")
      console.log("    secure_url:", r.secure_url)
      console.log("    type:", r.type, "access_mode:", r.access_mode, "delivery_type:", r.delivery_type)
    }
  }
}
