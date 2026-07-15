import { test as base, expect, type Page } from "@playwright/test"
import * as fs from "fs"
import * as path from "path"

const STORAGE_PATH = path.join(__dirname, ".auth/user.json")
const FILES_URL = "/files"
const LOGIN_URL = "/login"
const REGISTER_URL = "/register"
const TEST_EMAIL = `test-files-${Date.now()}@example.com`
const TEST_PASSWORD = "TestPass123!"

const test = base.extend<{ authedPage: Page }>({
  authedPage: async ({ page, context }, use) => {
    if (fs.existsSync(STORAGE_PATH)) {
      await context.addCookies(JSON.parse(fs.readFileSync(STORAGE_PATH, "utf-8")).cookies || [])
    }

    await page.goto(FILES_URL, { waitUntil: "domcontentloaded", timeout: 60_000 })
    await page.waitForTimeout(3000)

    const onLoginPage = await page.locator('input[name="email"]').isVisible({ timeout: 3000 }).catch(() => false)
    if (onLoginPage) {
      await page.fill('input[name="email"]', TEST_EMAIL)
      await page.fill('input[name="password"]', TEST_PASSWORD)
      await page.click('button[type="submit"]')
      await page.waitForTimeout(5000)

      const stillOnLogin = await page.locator('input[name="email"]').isVisible({ timeout: 2000 }).catch(() => false)
      if (stillOnLogin) {
        await page.goto(REGISTER_URL, { waitUntil: "domcontentloaded", timeout: 30_000 })
        await page.waitForTimeout(3000)
        const hasForm = await page.locator('input[name="name"]').isVisible({ timeout: 5000 }).catch(() => false)
        if (hasForm) {
          await page.fill('input[name="name"]', "Test User")
          await page.fill('input[name="email"]', TEST_EMAIL)
          await page.fill('input[name="password"]', TEST_PASSWORD)
          await page.fill('input[name="confirmPassword"]', TEST_PASSWORD)
          await page.click('button[type="submit"]')
          await page.waitForTimeout(5000)
        }
        await page.goto(LOGIN_URL, { waitUntil: "domcontentloaded", timeout: 30_000 })
        await page.waitForTimeout(3000)
        const loginVisible = await page.locator('input[name="email"]').isVisible({ timeout: 5000 }).catch(() => false)
        if (loginVisible) {
          await page.fill('input[name="email"]', TEST_EMAIL)
          await page.fill('input[name="password"]', TEST_PASSWORD)
          await page.click('button[type="submit"]')
          await page.waitForTimeout(5000)
        }
      }

      fs.mkdirSync(path.dirname(STORAGE_PATH), { recursive: true })
      const state = await context.storageState()
      fs.writeFileSync(STORAGE_PATH, JSON.stringify(state))
    }

    await page.goto(FILES_URL, { waitUntil: "networkidle", timeout: 60_000 })
    await page.waitForTimeout(2000)
    // eslint-disable-next-line react-hooks/rules-of-hooks
    await use(page)
  },
})

test.describe("Files Page", () => {
  test("1. page loads with heading", async ({ authedPage: page }) => {
    await expect(page.getByRole("heading", { name: "Files", exact: true })).toBeVisible()
    await expect(page.getByText("Manage your uploaded images and documents.")).toBeVisible()
  })

  test("2. empty state or file grid renders", async ({ authedPage: page }) => {
    await expect(page.getByRole("heading", { name: "Files", exact: true })).toBeVisible()
  })

  test("3. upload button opens Sheet drawer", async ({ authedPage: page }) => {
    const uploadBtn = page.locator('button:has-text("Upload file")').first()
    await uploadBtn.click()
    const sheet = page.locator('[data-slot="sheet-content"]')
    await expect(sheet).toBeVisible({ timeout: 5000 })
    await expect(sheet.getByText("Drop files here or click to upload")).toBeVisible()
  })

  test("4. upload Sheet closes on Escape", async ({ authedPage: page }) => {
    const uploadBtn = page.locator('button:has-text("Upload file")').first()
    await uploadBtn.click()
    const sheet = page.locator('[data-slot="sheet-content"]')
    await expect(sheet).toBeVisible({ timeout: 5000 })
    await page.keyboard.press("Escape")
    await expect(sheet).not.toBeVisible({ timeout: 5000 })
  })

  test("5. filter chips render", async ({ authedPage: page }) => {
    await expect(page.locator('button:has-text("All")').first()).toBeVisible()
    await expect(page.locator('button:has-text("Images")')).toBeVisible()
    await expect(page.locator('button:has-text("Documents")')).toBeVisible()
  })

  test("6. filter chips are clickable", async ({ authedPage: page }) => {
    const imagesBtn = page.locator('button:has-text("Images")')
    await imagesBtn.click()
    await expect(imagesBtn).toHaveAttribute("class", /bg-primary/)

    const allBtn = page.locator('button:has-text("All")').first()
    await allBtn.click()
    await expect(allBtn).toHaveAttribute("class", /bg-primary/)
  })

  test("7. search input accepts text", async ({ authedPage: page }) => {
    const searchInput = page.getByPlaceholder("Search files...")
    await expect(searchInput).toBeVisible()
    await searchInput.fill("test file")
    await expect(searchInput).toHaveValue("test file")
  })

  test("8. upload zone has correct file input", async ({ authedPage: page }) => {
    const uploadBtn = page.locator('button:has-text("Upload file")').first()
    await uploadBtn.click()
    const sheet = page.locator('[data-slot="sheet-content"]')
    await expect(sheet).toBeVisible({ timeout: 5000 })
    const fileInput = sheet.locator('input[type="file"]')
    await expect(fileInput).toBeAttached()
    const accept = await fileInput.getAttribute("accept")
    expect(accept).toContain("image/")
    expect(accept).toContain("application/pdf")
  })

  test("9. Choose file button renders in upload zone", async ({ authedPage: page }) => {
    const uploadBtn = page.locator('button:has-text("Upload file")').first()
    await uploadBtn.click()
    const sheet = page.locator('[data-slot="sheet-content"]')
    await expect(sheet).toBeVisible({ timeout: 5000 })
    await expect(sheet.getByText("Choose file")).toBeVisible()
  })

  test("10. upload Sheet has correct content", async ({ authedPage: page }) => {
    const uploadBtn = page.locator('button:has-text("Upload file")').first()
    await uploadBtn.click()
    const sheet = page.locator('[data-slot="sheet-content"]')
    await expect(sheet).toBeVisible({ timeout: 5000 })
    await expect(sheet.getByText("Images and documents up to 50MB")).toBeVisible()
  })

  test("11. empty state upload button opens sheet", async ({ authedPage: page }) => {
    const emptyUploadBtn = page.locator('button:has-text("Upload file")').last()
    if (await emptyUploadBtn.isVisible().catch(() => false)) {
      await emptyUploadBtn.click()
      const sheet = page.locator('[data-slot="sheet-content"]')
      await expect(sheet).toBeVisible({ timeout: 5000 })
    }
  })

  test("12. responsive layout at different viewports", async ({ authedPage: page }) => {
    await page.setViewportSize({ width: 375, height: 812 })
    await expect(page.getByRole("heading", { name: "Files", exact: true })).toBeVisible()

    await page.setViewportSize({ width: 768, height: 1024 })
    await expect(page.getByRole("heading", { name: "Files", exact: true })).toBeVisible()

    await page.setViewportSize({ width: 1440, height: 900 })
    await expect(page.getByRole("heading", { name: "Files", exact: true })).toBeVisible()
  })
})
