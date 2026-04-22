const axios = require('axios');

const getImageDataUrlFromBuffer = (buffer) => {
  const base64Image = Buffer.from(buffer, 'binary').toString('base64');
  return `data:image/jpeg;base64,${base64Image}`;
};

const generateWithPollinations = async (prompt) => {
  const seed = Math.floor(Math.random() * 1000000);
  const pollinationsUrl = `https://image.pollinations.ai/prompt/${encodeURIComponent(
    prompt
  )}?width=1024&height=1024&seed=${seed}&nologo=true`;

  const response = await axios.get(pollinationsUrl, {
    responseType: 'arraybuffer',
  });

  return getImageDataUrlFromBuffer(response.data);
};

const generateImage = async (req, res) => {
  try {
    const { prompt, style } = req.body;

    if (!prompt) {
      return res.status(400).json({ error: 'Prompt is required' });
    }

    let finalPrompt = prompt;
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

    const hfApiKey = process.env.HF_API_KEY;

    if (!hfApiKey) {
      try {
        const fallbackImage = await generateWithPollinations(finalPrompt);
        return res.status(200).json({
          image: fallbackImage,
          provider: 'pollinations',
          warning: 'Hugging Face API key is missing; using fallback provider.',
        });
      } catch (fallbackError) {
        console.error('Fallback generation failed:', fallbackError.message);
        return res
          .status(500)
          .json({ error: 'Image provider is unavailable. Please try again later.' });
      }
    }

    const response = await axios.post(
      'https://router.huggingface.co/hf-inference/models/black-forest-labs/FLUX.1-schnell',
      { inputs: finalPrompt },
      {
        headers: {
          'Authorization': `Bearer ${hfApiKey}`,
          'Content-Type': 'application/json',
          'Accept': 'image/jpeg'
        },
        responseType: 'arraybuffer',
      }
    );

    const imageString = getImageDataUrlFromBuffer(response.data);

    return res.status(200).json({ image: imageString });
    
  } catch (error) {
    console.error('Error generating image:', error.message);
    
    if (error.response && error.response.status === 503) {
      return res.status(503).json({ 
        error: 'The AI model is currently loading. Please try again in a few seconds.' 
      });
    }

    if (error.response && [401, 402, 429].includes(error.response.status)) {
      try {
        const { prompt, style } = req.body;
        let fallbackPrompt = prompt;
        if (style) fallbackPrompt += `, ${style} style`;

        const fallbackImage = await generateWithPollinations(fallbackPrompt);
        return res.status(200).json({
          image: fallbackImage,
          provider: 'pollinations',
          warning: 'Using fallback provider due to Hugging Face quota/auth limits.',
        });
      } catch (fallbackError) {
        console.error('Fallback generation failed:', fallbackError.message);
      }
    }

    return res.status(500).json({ error: 'Failed to generate image. Please try again later.' });
  }
};

module.exports = {
  generateImage
};
