import { chromium } from "playwright"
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

console.log("CLOUD_NAME:", CLOUD_NAME)
console.log("API_KEY:", API_KEY ? API_KEY.substring(0, 5) + "..." : "MISSING")

const browser = await chromium.launch({ headless: true })
const context = await browser.newContext()
const page = await context.newPage()

// Collect all console messages
const consoleMessages = []
page.on("console", (msg) => {
  consoleMessages.push("[" + msg.type() + "] " + msg.text())
})

// Collect network failures
const networkErrors = []
page.on("requestfailed", (req) => {
  networkErrors.push(req.url() + " - " + (req.failure()?.errorText || "unknown"))
})

// Collect responses for Cloudinary URLs
const cloudinaryResponses = []
page.on("response", (resp) => {
  if (resp.url().includes("cloudinary.com")) {
    cloudinaryResponses.push({
      url: resp.url(),
      status: resp.status(),
      headers: Object.fromEntries(resp.headers().entries ? resp.headers().entries() : []),
    })
  }
})

// Login
console.log("\n=== LOGIN ===")
await page.goto("http://localhost:3000/login")
await page.waitForLoadState("networkidle")
await page.fill('input[type="email"]', "test@test.com")
await page.fill('input[type="password"]', "12345678")
await page.click('button[type="submit"]')
await page.waitForURL("**/dashboard", { timeout: 15000 })
console.log("Logged in")

// Navigate to files
console.log("\n=== FILES PAGE ===")
await page.goto("http://localhost:3000/files")
await page.waitForLoadState("networkidle")
await page.waitForTimeout(3000)

// Get file data via page context using fetch to our own API
const filesResponse = await page.evaluate(async () => {
  // Use the server action via fetch
  const res = await fetch("/api/debug/files", { method: "GET" }).catch(() => null)
  if (res) return await res.json()
  return null
})
console.log("Files from debug API:", JSON.stringify(filesResponse, null, 2))

// Alternative: scrape the page for file data
const fileListItems = await page.locator('[title="Preview"]').count()
console.log("Preview buttons found:", fileListItems)

if (fileListItems > 0) {
  // Click the first preview button and watch network
  console.log("\n=== CLICKING PREVIEW ===")
  cloudinaryResponses.length = 0
  networkErrors.length = 0

  await page.locator('[title="Preview"]').first().click()
  await page.waitForTimeout(5000)

  console.log("\nCloudinary responses during preview:")
  for (const r of cloudinaryResponses) {
    console.log("  URL:", r.url.substring(0, 150))
    console.log("  Status:", r.status)
    console.log("")
  }

  console.log("Network errors during preview:")
  for (const e of networkErrors) {
    console.log("  ", e)
  }

  // Take screenshot
  await page.screenshot({ path: "debug-preview.png", fullPage: true })
  console.log("\nScreenshot saved: debug-preview.png")

  // Check dialog content
  const dialogVisible = await page.locator('[role="dialog"]').isVisible()
  console.log("Dialog visible:", dialogVisible)

  if (dialogVisible) {
    const dialogText = await page.locator('[role="dialog"]').textContent()
    console.log("Dialog text (first 500 chars):", dialogText?.substring(0, 500))
  }
}

// Now check the download button behavior
console.log("\n=== TEST DOWNLOAD ===")
if (fileListItems > 0) {
  // Close any open dialog
  await page.keyboard.press("Escape")
  await page.waitForTimeout(500)

  cloudinaryResponses.length = 0
  networkErrors.length = 0

  // Click download button
  const downloadBtn = page.locator('[title="Download"]').first()
  if (await downloadBtn.isVisible()) {
    await downloadBtn.click()
    await page.waitForTimeout(5000)

    console.log("Cloudinary responses after download click:")
    for (const r of cloudinaryResponses) {
      console.log("  URL:", r.url.substring(0, 150))
      console.log("  Status:", r.status)
    }
    console.log("Network errors after download:")
    for (const e of networkErrors) {
      console.log("  ", e)
    }
  }
}

// Check all console messages
console.log("\n=== CONSOLE MESSAGES ===")
for (const msg of consoleMessages) {
  console.log("  ", msg)
}

// Now directly test Cloudinary URLs from Node.js (no browser)
console.log("\n=== DIRECT CLOUDINARY URL TESTS (from Node.js) ===")

// First, get files by querying the server
const loginCookies = await context.cookies()
const cookieHeader = loginCookies.map(c => c.name + "=" + c.value).join("; ")

// Use server action through HTTP
const filesResult = await page.evaluate(async () => {
  try {
    // @ts-ignore
    const actions = await import("@/lib/files/actions")
    const result = await actions.getFiles()
    return result
  } catch (e) {
    return { success: false, error: String(e) }
  }
})

console.log("\nFiles from server action:", JSON.stringify(filesResult, null, 2))

if (filesResult.success && filesResult.data) {
  for (const f of filesResult.data) {
    console.log("\n=== Testing URLs for:", f.name, "===")

    // Test original URL
    console.log("\n1. Original URL (from DB):")
    console.log("   ", f.url)
    try {
      const resp = await fetch(f.url, { method: "HEAD", redirect: "follow" })
      console.log("   Status:", resp.status)
      console.log("   Content-Type:", resp.headers.get("content-type"))
      console.log("   Content-Length:", resp.headers.get("content-length"))
      console.log("   Content-Disposition:", resp.headers.get("content-disposition"))
      console.log("   X-Cld-Error:", resp.headers.get("x-cld-error"))
    } catch (e) {
      console.log("   ERROR:", String(e))
    }

    // Test download URL
    console.log("\n2. Download URL:")
    console.log("   ", f.downloadUrl)
    try {
      const resp = await fetch(f.downloadUrl, { method: "HEAD", redirect: "follow" })
      console.log("   Status:", resp.status)
      console.log("   Content-Type:", resp.headers.get("content-type"))
      console.log("   Content-Length:", resp.headers.get("content-length"))
      console.log("   Content-Disposition:", resp.headers.get("content-disposition"))
      console.log("   X-Cld-Error:", resp.headers.get("x-cld-error"))
    } catch (e) {
      console.log("   ERROR:", String(e))
    }
  }
}

await browser.close()
console.log("\n=== DONE ===")
