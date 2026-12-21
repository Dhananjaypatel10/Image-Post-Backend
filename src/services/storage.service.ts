import { Imagekit } from "imagekit/nodejs"
import { IMAGEKIT_PRIVATE_KEY } from "../config/dotenv.js"

const imagekit = new Imagekit({
  privatekey: IMAGEKIT_PRIVATE_KEY
})

export async function uploadImage(buffer: Buffer) {
  const result = await imagekit.client.upload({
    file: buffer.toString("base64"),
    filename: `image-${Date.now()}.jpg`
  })

  return result;
}

