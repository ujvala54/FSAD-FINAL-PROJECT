const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
const streamifier = require("streamifier");
const cloudinary = require("cloudinary").v2;

function hasCloudinary() {
  return Boolean(process.env.CLOUDINARY_CLOUD_NAME && process.env.CLOUDINARY_API_KEY && process.env.CLOUDINARY_API_SECRET);
}

function initCloudinary() {
  if (!hasCloudinary()) return;
  cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
  });
}

async function uploadImage(file) {
  if (!file) return { url: "", publicId: "" };

  if (hasCloudinary()) {
    initCloudinary();
    const result = await new Promise((resolve, reject) => {
      const uploadStream = cloudinary.uploader.upload_stream(
        { folder: process.env.CLOUDINARY_FOLDER || "smart-city", resource_type: "image" },
        (error, res) => {
          if (error) reject(error);
          else resolve(res);
        }
      );
      streamifier.createReadStream(file.buffer).pipe(uploadStream);
    });
    return { url: result.secure_url, publicId: result.public_id };
  }

  const uploadsDir = path.join(process.cwd(), "uploads");
  fs.mkdirSync(uploadsDir, { recursive: true });
  const ext = (file.originalname || "").split(".").pop() || "jpg";
  const name = `${Date.now()}-${crypto.randomBytes(8).toString("hex")}.${ext}`;
  const outPath = path.join(uploadsDir, name);
  fs.writeFileSync(outPath, file.buffer);
  return { url: `/uploads/${name}`, publicId: "" };
}

async function deleteImage(publicId) {
  if (!publicId) return;
  if (!hasCloudinary()) return;
  initCloudinary();
  await cloudinary.uploader.destroy(publicId);
}

module.exports = { uploadImage, deleteImage, hasCloudinary };

