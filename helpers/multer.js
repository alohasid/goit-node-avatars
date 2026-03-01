import multer from 'multer';
import path from 'path';

const tempDir = path.join(path.resolve(), 'temp');

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, tempDir);
    },
    filename: (req, file, cb) => {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        cb(null, uniqueSuffix + path.extname(fiзззle.originalname));
    }
});

const upload = multer({ storage });

export default upload.single('avatar');