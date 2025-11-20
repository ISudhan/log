const LogEntry = require('../models/LogEntry');
const { parseFileToText } = require('../utils/fileParser');
const { runRegexAnalysis } = require('../services/regexAnalyzer');
const { analyzeWithPresidio } = require('../services/presidioService');
const { mergeFindings, maskText } = require('../services/maskingService');
const logger = require('../utils/logger');

const ingestLog = async (req, res, next) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'A .txt, .log, or .json file is required.' });
    }

    const plainText = parseFileToText(req.file);

    const regexFindings = runRegexAnalysis(plainText);

    let presidioFindings = [];
    try {
      presidioFindings = await analyzeWithPresidio(plainText);
    } catch (error) {
      logger.warn({ err: error }, 'Presidio analysis failed; continuing with regex results only.');
    }

    const combinedFindings = mergeFindings(regexFindings, presidioFindings);
    const { maskedText, summary } = maskText(plainText, combinedFindings);

    const logEntry = await LogEntry.create({
      fileName: req.file.originalname,
      originalContent: plainText,
      maskedContent: maskedText,
      regexFindings,
      presidioFindings,
      combinedFindings,
      metadata: {
        size: req.file.size,
        mimetype: req.file.mimetype,
        maskingSummary: summary,
      },
    });

    return res.status(201).json({
      id: logEntry._id,
      maskedContent: logEntry.maskedContent,
      summary,
      regexFindings,
      presidioFindings,
      combinedFindings,
    });
  } catch (error) {
    return next(error);
  }
};

const getLogEntry = async (req, res, next) => {
  try {
    const { id } = req.params;
    const entry = await LogEntry.findById(id).lean();

    if (!entry) {
      return res.status(404).json({ error: 'Log entry not found.' });
    }

    return res.json(entry);
  } catch (error) {
    return next(error);
  }
};

module.exports = { ingestLog, getLogEntry };


