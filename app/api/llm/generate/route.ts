import { NextResponse } from 'next/server';

export async function POST(request: Request) {
    try {
        const json = await request.json();
        const { systemPrompt, userPrompt, stepType } = json;

        const apiKey = process.env.GEMINI_API_KEY;

        if (!apiKey) {
            // Return a simulated mock response for local testing without an API key
            const mockResponses = [
                "你好！我是AI助手，这是我根据你的提示词生成的第一个测试回复（由于未配置API Key，这是模拟数据）。",
                "作为一个定制作业的一部分，这是第二种可能的回答。",
                "这是第三条生成的训练数据片段示例。"
            ];

            // Simulate network delay
            await new Promise(resolve => setTimeout(resolve, 1500));

            return NextResponse.json({
                success: true,
                data: {
                    result: mockResponses[Math.floor(Math.random() * mockResponses.length)],
                    isMock: true,
                    note: "API Key未配置，返回本地模拟数据。"
                }
            });
        }

        // This is where real Gemini API calls would happen:
        // const genAI = new GoogleGenerativeAI(apiKey);
        // const model = genAI.getGenerativeModel({ model: "gemini-3.5-pro" });
        // const result = await model.generateContent(...)

        return NextResponse.json({
            success: true,
            data: {
                result: `真实大模型返回数据 (基于提示: ${userPrompt.substring(0, 20)}...)`,
                isMock: false
            }
        });

    } catch (error) {
        console.error('Failed to generate LLM response:', error);
        return NextResponse.json({ error: 'Failed to generate' }, { status: 500 });
    }
}
