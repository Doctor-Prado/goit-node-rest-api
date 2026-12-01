import multer from "multer";

const upload = multer({
    dest: "./tmp",

    limits: {
        fileSize: 5 * 1024 * 1024,
    },

    fileFilter: (req, file, cb) => {
        const allowedTypes = ["image/jpeg", "image/png"];

        if (!allowedTypes.includes(file.mimetype)) {
            const error = new Error("Only JPEG and PNG images are allowed");
            error.status = 400;
            return cb(error);
        }

        cb(null, true);
    }
});

export default upload;