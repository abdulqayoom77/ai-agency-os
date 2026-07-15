import { NextResponse } from "next/server"
import { v2 as cloudinary } from "cloudinary"
import { getAuthenticatedUserId } from "@/lib/auth/helpers"
import { FILE_CONFIG, getResourceType } from "@/lib/config/files"

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
  secure: true,
})

export async function POST(request: Request) {
  try {
    await getAuthenticatedUserId()

    const body = await request.json()
    const { filename, folder, mimeType } = body as {
      filename: string
      folder: string
      mimeType: string
    }

    if (!filename || !mimeType) {
      return NextResponse.json(
        { error: "filename and mimeType are required" },
        { status: 400 }
      )
    }

    const resourceType = getResourceType(mimeType)
    const publicId = `${Date.now()}_${Math.random().toString(36).slice(2, 10)}`
    const timestamp = Math.round(Date.now() / 1000)
    const folderPath = `${FILE_CONFIG.cloudinaryFolder}/${folder || "general"}`

    const paramsToSign: Record<string, string | number> = {
      folder: folderPath,
      public_id: publicId,
      timestamp,
    }

    const signature = cloudinary.utils.api_sign_request(
      paramsToSign,
      process.env.CLOUDINARY_API_SECRET!
    )

    return NextResponse.json({
      cloudName: process.env.CLOUDINARY_CLOUD_NAME,
      apiKey: process.env.CLOUDINARY_API_KEY,
      signature,
      timestamp,
      folder: folderPath,
      publicId,
      resourceType,
    })
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unauthorized"
    return NextResponse.json({ error: message }, { status: 401 })
  }
}
