import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, age, job, keyword1, keyword2, keyword3, genre } = body;

    if (!name || !age || !job || !keyword1 || !keyword2 || !keyword3 || !genre) {
      return NextResponse.json(
        { error: "모든 필드를 입력해주세요." },
        { status: 400 }
      );
    }

    const sanitize = (s: string) => String(s).slice(0, 50).replace(/[<>{}]/g, "");

    const prompt = `당신은 한국 최고의 영화 마케팅 크리에이티브 디렉터입니다.
아래 사람의 인생 정보를 바탕으로, 이 사람의 인생을 한 편의 한국 영화로 만들어주세요.
마치 CGV나 메가박스에서 볼 수 있는 실제 영화 포스터처럼 만들어주세요.

[입력 정보]
- 이름: ${sanitize(name)}
- 나이: ${sanitize(age)}세
- 직업: ${sanitize(job)}
- 인생 키워드: ${sanitize(keyword1)}, ${sanitize(keyword2)}, ${sanitize(keyword3)}
- 선호 장르: ${sanitize(genre)}

[출력 규칙]
반드시 아래 JSON 형식으로만 응답하세요. JSON 외의 텍스트는 절대 포함하지 마세요.

{
  "title": "감각적이고 임팩트 있는 한국어 영화 제목 (2-6글자, 세련되고 기억에 남는)",
  "genre": "${sanitize(genre)}",
  "rating": "적절한 관람등급 (전체 관람가/12세 관람가/15세 관람가 중 선택)",
  "tagline": "한줄 카피 (SNS에서 공유하고 싶은 인상적인 문장, 20자 이내)",
  "synopsis": "이 사람의 인생을 영화처럼 각색한 시놉시스 (3-4문장, 드라마틱하고 몰입감 있게. 실제 한국 영화 시놉시스처럼 작성)",
  "cast": {
    "lead": "주연 배우 (실제 유명 한국 배우, 이 사람의 나이대와 이미지에 맞게)",
    "supporting1": "조연1 (실제 유명 한국 배우)",
    "supporting2": "조연2 (실제 유명 한국 배우)"
  },
  "director_style": "가장 어울리는 한국 감독 이름 (봉준호/박찬욱/최동훈/나홍진/이창동/홍상수/윤종빈/김지운 중 선택)",
  "release_date": "2026년 날짜 (예: 2026.03.15)",
  "score": "평점 (4.3~4.9 사이 소수점 1자리)",
  "mood_color": "포스터 메인 색상 hex코드 (어둡고 시네마틱한 톤, 예: #1a3a5c)"
}

중요 지침:
- 영화 제목은 짧고 임팩트 있어야 합니다. 한국 흥행 영화 제목처럼 세련되게.
- 태그라인은 "이 문장 하나로 영화가 궁금해진다" 수준이어야 합니다.
- 시놉시스는 이 사람의 직업, 키워드를 자연스럽게 녹여서 실제 영화처럼 작성.
- 배우 캐스팅은 나이대, 직업, 장르에 맞게 현실적으로 선택.
- mood_color는 어둡고 시네마틱한 색상으로 (밝은 색 절대 금지).
- score는 문자열로 "4.7" 형태.`;

    const completion = await openai.chat.completions.create({
      model: "gpt-4o",
      messages: [{ role: "user", content: prompt }],
      temperature: 0.85,
      max_tokens: 800,
    });

    const content = completion.choices[0]?.message?.content;
    if (!content) {
      return NextResponse.json(
        { error: "AI 응답을 받지 못했습니다." },
        { status: 500 }
      );
    }

    let jsonStr = content.trim();
    if (jsonStr.startsWith("```")) {
      jsonStr = jsonStr.replace(/```json?\n?/g, "").replace(/```\s*$/g, "").trim();
    }

    const movieData = JSON.parse(jsonStr);

    // Validate required fields
    const required = ["title", "genre", "rating", "tagline", "synopsis", "cast", "director_style", "release_date", "score", "mood_color"];
    for (const field of required) {
      if (!movieData[field]) {
        return NextResponse.json(
          { error: "AI 응답 형식이 올바르지 않습니다." },
          { status: 500 }
        );
      }
    }

    return NextResponse.json(movieData);
  } catch (error) {
    console.error("Generation error:", error);
    return NextResponse.json(
      { error: "영화 포스터 생성에 실패했습니다. 잠시 후 다시 시도해주세요." },
      { status: 500 }
    );
  }
}
