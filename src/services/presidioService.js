const axios = require('axios');
const logger = require('../utils/logger');

const analyzeWithPresidio = async (text, entities = []) => {
  const endpoint = process.env.PRESIDIO_ANALYZER_ENDPOINT;

  if (!endpoint) {
    logger.warn('PRESIDIO_ANALYZER_ENDPOINT missing, skipping Presidio analysis');
    return [];
  }

  if (!text) {
    return [];
  }

  try {
    const response = await axios.post(
      endpoint,
      {
        text,
        entities,
        language: 'en',
      },
      {
        headers: {
          'Content-Type': 'application/json',
          ...(process.env.PRESIDIO_API_KEY && {
            'Ocp-Apim-Subscription-Key': process.env.PRESIDIO_API_KEY,
          }),
        },
        timeout: 10000,
      }
    );

    return (response.data || []).map((item) => ({
      detector: 'presidio',
      entityType: item.entity_type,
      score: item.score,
      start: item.start,
      end: item.end,
      text: text.slice(item.start, item.end),
    }));
  } catch (error) {
    logger.error({ err: error }, 'Presidio analysis failed');
    throw new Error('Unable to reach Microsoft Presidio Analyzer service');
  }
};

module.exports = { analyzeWithPresidio };


