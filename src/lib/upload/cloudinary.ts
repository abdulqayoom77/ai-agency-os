import { v2 as cloudinary } from "cloudinary"
import { getResourceType, FILE_CONFIG } from "@/lib/config/files"
import type { CloudinaryResourceType } from "@/lib/config/files"

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
  secure: true,
})

export { cloudinary }

export type CloudinaryUploadResult = {
  url: string
  publicId: string
  format: string
  resourceType: CloudinaryResourceType
  bytes: number
}

export async function uploadToCloudinary(
  fileBuffer: Buffer,
  folder: string,
  publicId: string,
  mimeType: string
): Promise<CloudinaryUploadResult> {
  const resourceType = getResourceType(mimeType)

  const result = await new Promise<CloudinaryUploadResult>((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      {
        folder: `${FILE_CONFIG.cloudinaryFolder}/${folder}`,
        public_id: publicId,
        resource_type: resourceType,
      },
      (error, result) => {
        if (error) return reject(error)
        if (!result) return reject(new Error("No result from Cloudinary"))
        resolve({
          url: result.secure_url,
          publicId: result.public_id,
          format: result.format,
          resourceType: result.resource_type as CloudinaryResourceType,
          bytes: result.bytes,
        })
      }
    )
    stream.end(fileBuffer)
  })

  return result
}

export async function deleteFromCloudinary(
  publicId: string,
  resourceType: CloudinaryResourceType = "image"
): Promise<void> {
  await cloudinary.uploader.destroy(publicId, {
    resource_type: resourceType,
  })
}

export function generateCloudinaryDownloadUrl(
  publicId: string,
  resourceType: CloudinaryResourceType,
  format: string
): string {
  return cloudinary.url(publicId, {
    resource_type: resourceType,
    type: "upload",
    format: format || undefined,
    secure: true,
    sign_url: false,
    transformation: [{ flags: "attachment" }],
  })
}

export function generateCloudinaryPreviewUrl(
  publicId: string,
  resourceType: CloudinaryResourceType,
  format: string
): string {
  return cloudinary.url(publicId, {
    resource_type: resourceType,
    type: "upload",
    format: format || undefined,
    secure: true,
    sign_url: false,
  })
}
