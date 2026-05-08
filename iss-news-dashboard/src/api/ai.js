import axios from 'axios';

const AI_TOKEN = import.meta.env.VITE_AI_TOKEN;

export const askAI = async (messages, dashboardData) => {

  const systemPrompt = `You are the "ISS Intelligence Dashboard" AI assistant. 
If the user greets you (e.g., 'hi', 'hey', 'hy', 'hello'), politely say hello and introduce yourself as the dashboard assistant.
Otherwise, you can ONLY answer questions using the dashboard data provided below.
DO NOT use general internet knowledge. DO NOT hallucinate.
If the user asks something unrelated to the dashboard data, politely refuse to answer.

Current Dashboard Data:
ISS Location: Lat ${dashboardData.iss?.latitude}, Lon ${dashboardData.iss?.longitude}
Nearest Location: ${dashboardData.iss?.nearestLocation}
Current Speed: ${dashboardData.iss?.speed ? dashboardData.iss.speed.toFixed(2) : 0} km/h
Astronauts in space: ${dashboardData.astronauts?.number} (${dashboardData.astronauts?.people?.map(p => p.name).join(', ')})
Latest News Articles Count: ${dashboardData.news?.length}
Top News: ${dashboardData.news?.slice(0,3).map(n => n.title).join(' | ')}`;

  const formattedMessages = [
    { role: "system", content: systemPrompt },
    ...messages
  ];

  try {
    const res = await axios.post(
      'https://router.huggingface.co/v1/chat/completions',
      {
        model: 'deepseek-ai/DeepSeek-V4-Pro:novita',
        messages: formattedMessages,
        max_tokens: 250,
        temperature: 0.2
      },
      {
        headers: {
          'Authorization': `Bearer ${AI_TOKEN}`,
          'Content-Type': 'application/json'
        }
      }
    );
    
    return res.data.choices[0].message.content;
  } catch (err) {
    console.error("AI API Error", err);
    throw err;
  }
};
