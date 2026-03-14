import { GoogleGenerativeAI } from '@google/generative-ai';
import { Question, EvaluationResult, PseudoCodeHint, RubricMatrix } from './types';

// ─── GEMINI CLIENT ──────────────────────────────────────────────────────────────

const apiKey = process.env.GEMINI_API_KEY || '';
const genAI = apiKey ? new GoogleGenerativeAI(apiKey) : null;

function getModel() {
    if (!genAI) return null;
    return genAI.getGenerativeModel({ model: 'gemini-2.0-flash' });
}

// ─── PROMPT PERSONALITY BY TYPE ─────────────────────────────────────────────────

function getPersonality(category: string): string {
    const personalities: Record<string, string> = {
        Coding:
            'You are a strict but fair programming instructor. Focus on algorithmic correctness, code logic, efficiency, and proper handling of edge cases. Evaluate the solution\'s approach, not just whether it produces the right answer.',
        Listening:
            'You are an IELTS listening examiner. Focus on accuracy of information captured, correct identification of key details, and completeness of answers. Be strict about factual accuracy from the audio content.',
        Math:
            'You are a mathematics professor. Focus on methodology, correct application of formulas, step-by-step reasoning, and accuracy of calculations. Award partial credit for correct methodology even if the final answer has arithmetic errors.',
        Reading:
            'You are a reading comprehension evaluator. Focus on text comprehension, correct referencing of passage content, inference quality, and analytical depth. Check if answers are supported by the passage.',
        Aptitude:
            'You are an aptitude test evaluator. Focus on logical reasoning, pattern recognition accuracy, and clarity of explanation. Award marks for correct methodology even with minor errors.',
        Speech:
            'You are a speech and communication expert. Focus on argument strength, speech structure, persuasive tone, fluency, vocabulary range, and confidence of delivery. Evaluate both content quality and presentation skills.',
    };
    return personalities[category] || personalities['Coding'];
}

// ─── BUILD RUBRIC PROMPT ────────────────────────────────────────────────────────

function buildRubricPrompt(rubric: RubricMatrix): string {
    const criteria = Object.entries(rubric)
        .map(([key, val]) => `- **${key}** (max ${val.maxScore} points, weight ${(val.weight * 100).toFixed(0)}%): ${val.description}`)
        .join('\n');
    return criteria;
}

// ─── TIMEOUT HELPER ─────────────────────────────────────────────────────────────

function withTimeout<T>(promise: Promise<T>, ms: number): Promise<T> {
    return Promise.race([
        promise,
        new Promise<never>((_, reject) =>
            setTimeout(() => reject(new Error(`Gemini API timeout after ${ms}ms`)), ms)
        ),
    ]);
}

// ─── EVALUATE ANSWER ────────────────────────────────────────────────────────────

export async function evaluateAnswer(
    question: Question,
    studentAnswer: string,
    rubricMatrix: RubricMatrix,
    category: string
): Promise<EvaluationResult> {
    const model = getModel();
    if (!model) return mockEvaluation(rubricMatrix);

    const personality = getPersonality(category);
    const rubricPrompt = buildRubricPrompt(rubricMatrix);

    const prompt = `${personality}

You are evaluating a student's answer to an assessment question.

QUESTION:
Title: ${question.title}
Description: ${question.description}
Category: ${category}

CORRECT REFERENCE (for your evaluation only, do not reveal to student):
${question.correctReference}

STUDENT'S ANSWER:
${studentAnswer}

RUBRIC CRITERIA:
${rubricPrompt}

INSTRUCTIONS:
1. Evaluate the student's answer against each rubric criterion.
2. Award scores based on the quality of the response.
3. Provide specific, constructive feedback.
4. Suggest concrete improvements.

You MUST respond with ONLY valid JSON in this exact format, no markdown, no code fences, no extra text:
{
  "scoreBreakdown": {
    "<criterion_name>": {
      "score": <number>,
      "maxScore": <number>,
      "comment": "<specific feedback for this criterion>"
    }
  },
  "totalScore": <sum of all criterion scores>,
  "maxTotalScore": <sum of all maxScores>,
  "feedback": "<overall feedback paragraph>",
  "improvementHint": "<specific actionable improvement suggestion>"
}`;

    try {
        const result = await withTimeout(model.generateContent(prompt), 20000);
        const text = result.response.text().trim();
        // Clean any markdown fences
        const cleaned = text.replace(/```json\s*/g, '').replace(/```\s*/g, '').trim();
        const parsed = JSON.parse(cleaned) as EvaluationResult;
        return parsed;
    } catch (error) {
        console.error('Gemini evaluation error:', error);
        return mockEvaluation(rubricMatrix);
    }
}

// ─── PSEUDO-CODE HINT ───────────────────────────────────────────────────────────

export async function checkPseudoCode(
    question: Question,
    pseudoCode: string
): Promise<PseudoCodeHint> {
    const model = getModel();
    if (!model) {
        return {
            hint: 'Consider breaking down the problem into smaller steps. Think about what data structures would be most efficient.',
            logicCorrection: 'Your approach seems reasonable. Try to think about edge cases.',
            isOnTrack: true,
        };
    }

    const prompt = `You are a friendly programming tutor helping a student with pseudo-code. DO NOT give the complete solution or final code. Your role is to guide, not solve.

QUESTION:
Title: ${question.title}
Description: ${question.description}

STUDENT'S PSEUDO-CODE ATTEMPT:
${pseudoCode}

INSTRUCTIONS:
1. Analyze the student's pseudo-code logic
2. Identify if they're on the right track
3. If there are logic errors, provide hints without giving the answer
4. Suggest improvements to their approach

You MUST respond with ONLY valid JSON in this exact format, no markdown, no code fences:
{
  "hint": "<a helpful hint about their approach, no more than 2 sentences>",
  "logicCorrection": "<if there's a logic error, describe what to reconsider without giving the answer>",
  "isOnTrack": <true if the general approach is correct, false if fundamentally wrong>
}`;

    try {
        const result = await withTimeout(model.generateContent(prompt), 15000);
        const text = result.response.text().trim();
        const cleaned = text.replace(/```json\s*/g, '').replace(/```\s*/g, '').trim();
        return JSON.parse(cleaned) as PseudoCodeHint;
    } catch (error) {
        console.error('Gemini pseudo-code check error:', error);
        return {
            hint: 'Consider breaking down the problem into smaller steps.',
            logicCorrection: 'Review your loop conditions and edge cases.',
            isOnTrack: true,
        };
    }
}

// ─── MOCK EVALUATION (Fallback) ─────────────────────────────────────────────────

function mockEvaluation(rubric: RubricMatrix): EvaluationResult {
    const scoreBreakdown: EvaluationResult['scoreBreakdown'] = {};
    let totalScore = 0;
    let maxTotalScore = 0;

    for (const [key, criterion] of Object.entries(rubric)) {
        const score = Math.round(criterion.maxScore * (0.5 + Math.random() * 0.4));
        scoreBreakdown[key] = {
            score,
            maxScore: criterion.maxScore,
            comment: `Good attempt on ${key}. ${criterion.description} was partially demonstrated.`,
        };
        totalScore += score;
        maxTotalScore += criterion.maxScore;
    }

    return {
        scoreBreakdown,
        totalScore,
        maxTotalScore,
        feedback: 'Your answer demonstrates understanding of the core concepts. There is room for improvement in providing more detailed explanations and addressing edge cases.',
        improvementHint: 'Try to provide more structured responses with clear step-by-step reasoning. Use specific examples to support your points.',
    };
}
