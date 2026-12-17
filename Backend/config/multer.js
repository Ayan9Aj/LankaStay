
import multer from "multer"; // Import multer for handling file uploads
import fs from "fs"; // Import fs for file system operations

const uploadDir = "uploads";

if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir, { recursive: true });
}

const storage = multer.diskStorage({
    destination: "uploads",
    filename: (req, file, cb) => {
        // Generate a unique filename using the current timestamp and the original file name
        //cb is a callback function that takes an error (if any) and the filename as arguments
        cb(null, `${Date.now()}-${file.originalname}`);
    },
});
 // Export the multer instance with the defined storage configuration
export const upload = multer({ storage: storage });
