const express = require('express');
const multer = require('multer');
const { ingestLog, getLogEntry } = require('../controllers/logController');

const router = express.Router();
const upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: 5 * 1024 * 1024 } });

router.post('/logs', upload.single('logFile'), ingestLog);
router.get('/logs/:id', getLogEntry);

module.exports = router;


