const multer = require("multer");
const path = require("path");

const Storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "./storages");
  },
  filename: function (req, file, cb) {
    // Strip any path components from the client-supplied name to avoid traversal.
    const safeName = path.basename(file.originalname);
    const files = Date.now() + "-" + safeName;
    cb(null, file.fieldname + "-" + files);
  },
});

const ALLOWED_MIME = new Set([
  "image/png",
  "image/jpg",
  "image/jpeg",
  "video/mp4",
  "application/pdf",
]);

const upload = multer({
  storage: Storage,
  // 25 MB (was 10 GB, which effectively disabled the limit).
  limits: { fileSize: 25 * 1024 * 1024 },
  // Correct key is `fileFilter` (was misspelled `Filterfile`, so it never ran),
  // and the whitelist is now actually enforced.
  fileFilter: function (req, file, cb) {
    if (ALLOWED_MIME.has(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error("please enter a fitting file"));
    }
  },
});

module.exports = upload;
