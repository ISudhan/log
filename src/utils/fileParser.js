const path = require('path');

const SUPPORTED_EXTENSIONS = ['.txt', '.log', '.json'];

const parseFileToText = (file) => {
  if (!file) {
    throw new Error('File is required.');
  }

  const ext = path.extname(file.originalname).toLowerCase();

  if (!SUPPORTED_EXTENSIONS.includes(ext)) {
    throw new Error(`Unsupported file type: ${ext}. Allowed: ${SUPPORTED_EXTENSIONS.join(', ')}`);
  }

  const raw = file.buffer.toString('utf-8');

  if (ext === '.json') {
    try {
      const parsed = JSON.parse(raw);
      return JSON.stringify(parsed, null, 2);
    } catch (error) {
      throw new Error('Invalid JSON file. Ensure the content is valid JSON.');
    }
  }

  return raw;
};

module.exports = { parseFileToText, SUPPORTED_EXTENSIONS };


