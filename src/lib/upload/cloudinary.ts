import { v2 as cloudinary } from "cloudinary"

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
  secure: true,
})

export type CloudinaryUploadResult = {
  url: string
  publicId: string
  format: string
  resourceType: string
  bytes: number
}

export async function uploadToCloudinary(
  fileBuffer: Buffer,
  folder: string,
  filename: string,
  mimeType: string
): Promise<CloudinaryUploadResult> {
  const resourceType = mimeType.startsWith("image/") ? "image" : "raw"

  const result = await new Promise<CloudinaryUploadResult>((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      {
        folder: `ai-agency-os/${folder}`,
        public_id: filename.replace(/\.[^.]+$/, ""),
        resource_type: resourceType,
        format: mimeType.split("/")[1]?.split("+")[0],
      },
      (error, result) => {
        if (error) return reject(error)
        if (!result) return reject(new Error("No result from Cloudinary"))
        resolve({
          url: result.secure_url,
          publicId: result.public_id,
          format: result.format,
          resourceType: result.resource_type,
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
  resourceType: "image" | "raw" = "image"
): Promise<void> {
  await cloudinary.uploader.destroy(publicId, {
    resource_type: resourceType,
  })
}
