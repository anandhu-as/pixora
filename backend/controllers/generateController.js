const axios = require('axios');
const { InferenceClient } = require('@huggingface/inference');

const toBuffer = (data) => {
  if (Buffer.isBuffer(data)) return data;
  if (data instanceof ArrayBuffer) return Buffer.from(data);
  return Buffer.from(data);
};

const getImageDataUrl = (data, contentType = 'image/jpeg') => {
  const buf = toBuffer(data);
  const mime =
    contentType && String(contentType).startsWith('image/')
      ? String(contentType).split(';')[0].trim()
      : 'image/jpeg';
  return `data:${mime};base64,${buf.toString('base64')}`;
};

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const fetchPollinationsImageDataUrl = async (prompt) => {
  const seed = Math.floor(Math.random() * 1000000);
  const pollinationsUrl = `https://image.pollinations.ai/prompt/${encodeURIComponent(
    prompt
  )}?width=1024&height=1024&seed=${seed}&nologo=true`;

  let lastError;
  for (let attempt = 1; attempt <= 3; attempt += 1) {
    try {
      const response = await axios.get(pollinationsUrl, {
        responseType: 'arraybuffer',
        timeout: 120000,
        maxContentLength: 25 * 1024 * 1024,
        maxBodyLength: 25 * 1024 * 1024,
        validateStatus: (status) => status === 200,
      });
      return getImageDataUrl(response.data, response.headers['content-type']);
    } catch (err) {
      lastError = err;
      const status = err.response?.status;
      if (status !== 429 || attempt === 3) break;
      await sleep(700 * attempt);
    }
  }
  throw lastError || new Error('Pollinations request failed');
};

const fetchKeywordImageDataUrl = async (prompt) => {
  const words = String(prompt)
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 6);
  const keywordPath = words.length > 0 ? words.join(',') : 'art';
  const url = `https://loremflickr.com/1024/1024/${keywordPath}`;

  const response = await axios.get(url, {
    responseType: 'arraybuffer',
    timeout: 30000,
    maxRedirects: 5,
    validateStatus: (status) => status === 200,
  });
  return getImageDataUrl(response.data, response.headers['content-type']);
};

const generateImage = async (req, res) => {
  let finalPrompt = '';
  try {
    const { prompt, style } = req.body;

    if (!prompt) {
      return res.status(400).json({ error: 'Prompt is required' });
    }

    finalPrompt = prompt;
    if (style) {
      if (style.toLowerCase() === 'realistic') {
        finalPrompt += ', highly detailed, photorealistic, 8k resolution, cinematic lighting';
      } else if (style.toLowerCase() === 'anime') {
        finalPrompt += ', anime style, studio ghibli, masterpiece, vibrant colors';
      } else if (style.toLowerCase() === 'cyberpunk') {
        finalPrompt += ', cyberpunk, neon lights, dystopian, futuristic city';
      } else if (style.toLowerCase() === 'fantasy') {
        finalPrompt += ', fantasy, magical, intricate details, epic scale, concept art';
      }
    }

    if (finalPrompt.length < 30 && !style) {
      finalPrompt += ', highly detailed, masterpiece, best quality';
    }

    const hfToken = process.env.HF_API_KEY || process.env.HF_TOKEN;
    const hfModel =
      process.env.HF_IMAGE_MODEL || 'black-forest-labs/FLUX.1-schnell';

    if (hfToken) {
      try {
        const client = new InferenceClient(hfToken);
        const blob = await client.textToImage({
          model: hfModel,
          inputs: finalPrompt,
          parameters: { num_inference_steps: 4 },
          provider: 'auto',
        });
        const buf = Buffer.from(await blob.arrayBuffer());
        return res.status(200).json({
          image: getImageDataUrl(buf, blob.type || 'image/jpeg'),
          provider: 'huggingface',
        });
      } catch (hfError) {
        console.error('Hugging Face image generation failed:', hfError.message);
      }
    }

    try {
      const imageDataUrl = await fetchPollinationsImageDataUrl(finalPrompt);
      return res.status(200).json({
        image: imageDataUrl,
        provider: 'pollinations',
        warning: hfToken
          ? 'Primary provider unavailable; used free image fallback.'
          : 'No Hugging Face token configured; using free image fallback.',
      });
    } catch (fallbackError) {
      console.error('Pollinations fallback failed:', fallbackError.message);
      try {
        const imageDataUrl = await fetchKeywordImageDataUrl(finalPrompt);
        return res.status(200).json({
          image: imageDataUrl,
          provider: 'keyword-fallback',
          warning:
            'AI providers are rate-limited right now; showing a keyword-based image fallback.',
        });
      } catch (keywordFallbackError) {
        console.error('Keyword image fallback failed:', keywordFallbackError.message);
      }
      return res.status(503).json({
        error:
          'Image providers are currently overloaded. Please wait a minute and try again.',
      });
    }
  } catch (error) {
    console.error('Error generating image:', error.message);
    return res.status(500).json({
      error: 'Failed to generate image. Please try again later.',
    });
  }
};

module.exports = {
  generateImage,
};
