import ImageKit from "imagekit";
import {
  IMAGEKIT_PRIVATE_KEY,
  IMAGEKIT_PUBLIC_KEY,
  IMAGEKIT_URL_KEY
} from "../config/dotenv.js";

const imagekit = new ImageKit({
  publicKey: IMAGEKIT_PUBLIC_KEY,
  privateKey: IMAGEKIT_PRIVATE_KEY,
  urlEndpoint: IMAGEKIT_URL_KEY
});

export async function uploadImage(buffer: Buffer) {

  const result = await imagekit.upload({
    file: buffer.toString("base64"),
    fileName: `image-${Date.now()}.jpg`
  });

  return result;
}