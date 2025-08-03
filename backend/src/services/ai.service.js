const { GoogleGenAI } = require("@google/genai");

// The client gets the API key from the environment variable `GEMINI_API_KEY`.

const ai = new GoogleGenAI({});

async function generateCaption(base64ImageFile) {

const contents = [
  {
    inlineData: {
      mimeType: "image/jpeg",
      data: base64ImageFile,
    },
  },
  { text: "Caption this image." },
  
];
const response = await ai.models.generateContent({
  model: "gemini-2.5-flash",
  contents: contents,
   config: {
      systemInstruction: "You are a creative social media caption generator. Your task is to look at the given image (or its description) and write an engaging, human-like caption that is short, catchy, and suitable for posting on Instagram, Facebook, or Twitter.The caption should  : - Match the vibe, mood, or theme of the image.- Use casual, friendly, or witty language and simple words.- Include relevant emojis if appropriate.- Be 1–2 lines long.use relavent hashtags.Always sound natural and modern, like a real person would post.",
    },
});
return response.text;
}

module.exports = generateCaption;