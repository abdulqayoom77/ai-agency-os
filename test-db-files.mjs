import { PrismaClient } from "./src/generated/prisma/client/index.js"

const prisma = new PrismaClient()

async function main() {
  const files = await prisma.file.findMany({ take: 5, orderBy: { createdAt: "desc" } })
  for (const f of files) {
    console.log("---")
    console.log("name:", f.name)
    console.log("url:", f.url)
    console.log("publicId:", f.publicId)
    console.log("resourceType:", f.resourceType)
    console.log("format:", f.format)
    console.log("mimeType:", f.mimeType)
    console.log("size:", f.size)
  }
  await prisma.$disconnect()
}

main()
