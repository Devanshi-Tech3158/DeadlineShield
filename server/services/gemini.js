/**
 * Gemini AI Service for DeadlineShield
 * Integrates with Google Generative AI SDK
 * Handles structured task breakdown, analysis, starting actions, risks, and retry mechanism
 */

const { GoogleGenerativeAI } = require('@google/generative-ai');

/**
 * Generates an intelligent, academic-specific fallback breakdown
 * when Gemini API key is missing, network is down, or quota is exceeded.
 */
function generateFallbackBreakdown(task, reason = 'Gemini API not configured or unavailable') {
  const effort = parseFloat(task.effortHours) || 6;
  const category = (task.category || 'Assignment').toLowerCase();
  const title = task.title || 'Academic Task';
  const course = task.course ? `for ${task.course}` : '';

  let steps = [];
  let analysis = `Structured academic assessment for "${title}". Estimated effort: ${effort} hours.`;
  let startingAction = 'Spend 15 minutes reviewing requirements and organizing working files.';
  let potentialRisks = 'Underestimating research time and leaving formatting to the last hour.';

  if (category.includes('exam')) {
    analysis = `High-stakes examination preparation ${course}. Requires active recall and timed problem-solving rather than passive reading.`;
    startingAction = 'Download the exact syllabus and list 3 high-weightage topics you feel least confident about.';
    potentialRisks = 'Spending too much time on easy familiar topics instead of practicing difficult past problems.';
    steps = [
      {
        title: 'Review Syllabus & Exam Pattern',
        description: `Analyze marking schemes and compile list of high-weightage topics ${course}.`,
        suggestedDay: 'Day 1',
        estimatedDuration: `${Math.max(1, Math.round(effort * 0.2))} hours`,
        status: 'pending'
      },
      {
        title: 'Core Concept Mastery & Notes',
        description: 'Read primary textbook chapters and prepare 1-page condensed formula sheets.',
        suggestedDay: 'Day 2',
        estimatedDuration: `${Math.max(1, Math.round(effort * 0.35))} hours`,
        status: 'pending'
      },
      {
        title: 'Solve Past Papers & Numerical Problems',
        description: 'Solve questions from the last 3-5 years under untimed conditions to build accuracy.',
        suggestedDay: 'Day 3',
        estimatedDuration: `${Math.max(1, Math.round(effort * 0.3))} hours`,
        status: 'pending'
      },
      {
        title: 'Timed Mock Test & Final Quick Revision',
        description: 'Attempt a simulated exam environment, review weak spots, and ensure proper rest.',
        suggestedDay: 'Day 4',
        estimatedDuration: `${Math.max(1, Math.round(effort * 0.15))} hours`,
        status: 'pending'
      }
    ];
  } else if (category.includes('project')) {
    analysis = `Software/engineering project with interdependent components. Critical path is database schema and core CRUD logic.`;
    startingAction = 'Open a text editor and write bullet points for the 3 main user workflows before writing any code.';
    potentialRisks = 'Feature creep and neglecting edge-case validation until submission day.';
    steps = [
      {
        title: 'Requirements & Scope Definition',
        description: `Define project objectives, user stories, and architecture requirements for "${title}".`,
        suggestedDay: 'Day 1',
        estimatedDuration: `${Math.max(1, Math.round(effort * 0.15))} hours`,
        status: 'pending'
      },
      {
        title: 'System Design & Database Schema',
        description: 'Design ER diagrams, database tables, component wireframes, and API endpoints.',
        suggestedDay: 'Day 2',
        estimatedDuration: `${Math.max(1, Math.round(effort * 0.2))} hours`,
        status: 'pending'
      },
      {
        title: 'Core Feature Implementation',
        description: 'Implement main logic, CRUD operations, backend handlers, and primary user workflows.',
        suggestedDay: 'Day 3',
        estimatedDuration: `${Math.max(1, Math.round(effort * 0.35))} hours`,
        status: 'pending'
      },
      {
        title: 'Testing, Edge Cases & Bug Fixing',
        description: 'Execute end-to-end user tests, fix boundary issues, and polish UI responsiveness.',
        suggestedDay: 'Day 4',
        estimatedDuration: `${Math.max(1, Math.round(effort * 0.15))} hours`,
        status: 'pending'
      },
      {
        title: 'Documentation, README & Submission',
        description: 'Write comprehensive project documentation, clean code comments, and prepare submission.',
        suggestedDay: 'Day 5',
        estimatedDuration: `${Math.max(1, Math.round(effort * 0.15))} hours`,
        status: 'pending'
      }
    ];
  } else if (category.includes('lab')) {
    analysis = `Experimental lab assignment requiring pre-lab theoretical derivations and verifiable test observations.`;
    startingAction = 'Verify your local development environment or hardware simulator runs cleanly with a Hello World test.';
    potentialRisks = 'Runtime bugs during the actual laboratory session and incomplete observation charts.';
    steps = [
      {
        title: 'Prelab Theory & Algorithm Setup',
        description: `Review experiment theory, expected input/output ranges, and required software tools.`,
        suggestedDay: 'Day 1',
        estimatedDuration: `${Math.max(1, Math.round(effort * 0.25))} hours`,
        status: 'pending'
      },
      {
        title: 'Code/Hardware Experimentation',
        description: 'Write the experiment code, run initial test cases, and record raw observations.',
        suggestedDay: 'Day 2',
        estimatedDuration: `${Math.max(1, Math.round(effort * 0.45))} hours`,
        status: 'pending'
      },
      {
        title: 'Analysis, Graphs & Lab Record Writing',
        description: 'Plot necessary charts, write inferences, format answers, and prepare for viva questions.',
        suggestedDay: 'Day 3',
        estimatedDuration: `${Math.max(1, Math.round(effort * 0.3))} hours`,
        status: 'pending'
      }
    ];
  } else if (category.includes('presentation')) {
    analysis = `Oral presentation focusing on slide clarity, narrative flow, and timed speaking delivery.`;
    startingAction = 'Write an outline of the 5 key slides: Title, Problem, Solution, Implementation, Conclusion.';
    potentialRisks = 'Too much text on slides and running out of time during Q&A.';
    steps = [
      {
        title: 'Outline & Content Research',
        description: `Identify key takeaways, cite reputable sources, and draft presentation talking points.`,
        suggestedDay: 'Day 1',
        estimatedDuration: `${Math.max(1, Math.round(effort * 0.3))} hours`,
        status: 'pending'
      },
      {
        title: 'Slide Deck Creation & Visuals',
        description: 'Build slides with clear visual hierarchy, diagrams, minimal text, and punchy titles.',
        suggestedDay: 'Day 2',
        estimatedDuration: `${Math.max(1, Math.round(effort * 0.4))} hours`,
        status: 'pending'
      },
      {
        title: 'Speech Rehearsal & Q&A Prep',
        description: 'Practice speaking aloud with a timer, prepare answers for potential audience questions.',
        suggestedDay: 'Day 3',
        estimatedDuration: `${Math.max(1, Math.round(effort * 0.3))} hours`,
        status: 'pending'
      }
    ];
  } else {
    // Standard Assignment
    steps = [
      {
        title: 'Understand Requirements & Outline',
        description: `Carefully read the prompt for "${title}", clarify questions, and create a solution outline.`,
        suggestedDay: 'Day 1',
        estimatedDuration: `${Math.max(1, Math.round(effort * 0.2))} hours`,
        status: 'pending'
      },
      {
        title: 'Core Draft & Solution Development',
        description: 'Write primary answers, code solutions, or report sections without premature editing.',
        suggestedDay: 'Day 2',
        estimatedDuration: `${Math.max(1, Math.round(effort * 0.5))} hours`,
        status: 'pending'
      },
      {
        title: 'Review, Proofreading & Submission',
        description: 'Verify calculations, check rubrics, format references, and complete final submission.',
        suggestedDay: 'Day 3',
        estimatedDuration: `${Math.max(1, Math.round(effort * 0.3))} hours`,
        status: 'pending'
      }
    ];
  }

  const subtasks = steps.map((s, idx) => ({
    id: `step-${Date.now()}-${idx + 1}`,
    stepNumber: idx + 1,
    title: s.title,
    description: s.description,
    suggestedDay: s.suggestedDay,
    estimatedDuration: s.estimatedDuration,
    status: 'pending'
  }));

  return {
    success: true,
    isAiGenerated: false,
    model: 'Manual Academic Template (AI Fallback)',
    fallbackReason: reason,
    summary: `Structured academic plan for "${title}" (${subtasks.length} manageable steps, approx. ${effort} hours total).`,
    analysis,
    startingAction,
    potentialRisks,
    subtasks
  };
}

/**
 * Calls Google Gemini API to generate real AI-assisted subtasks
 */
async function generateAiTaskBreakdown(task) {
  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey || apiKey === 'your_gemini_api_key_here' || apiKey.trim() === '') {
    return generateFallbackBreakdown(
      task,
      'Gemini API key is not configured in backend .env. Loaded verified academic template plan instead.'
    );
  }

  const modelName = process.env.GEMINI_MODEL || 'gemini-3.8-flash';

  const systemInstruction = `You are DeadlineShield AI, an elite academic productivity coach for students.
Your job is to break down stressful academic assignments, projects, exams, and labs into 3 to 6 manageable, realistic daily micro-milestones.
Requirements:
1. Divide the work logically based on the student's deadline and estimated effort.
2. Provide a 1-sentence analytical summary of the scope.
3. Provide a concrete "startingAction" (a frictionless 15-minute starter action to overcome procrastination).
4. Provide a "potentialRisks" warning (common student pitfalls for this category).
5. Return ONLY a valid JSON object matching the exact schema. No markdown formatting.`;

  const prompt = `Please create an actionable, structured deadline protection plan for the following student task:

Task Title: ${task.title}
Course/Subject: ${task.course || 'General'}
Category: ${task.category || 'Assignment'}
Difficulty: ${task.difficulty || 'Medium'}
Total Estimated Effort: ${task.effortHours || 5} hours
Deadline: ${task.deadline ? new Date(task.deadline).toDateString() : 'Upcoming'}
Additional Notes / Description: ${task.description || 'None provided'}

Respond with a JSON object in this exact structure:
{
  "summary": "Brief 1-sentence supportive strategy for the student",
  "analysis": "Short analysis of task complexity and scope",
  "startingAction": "Concrete immediate 15-minute action to get started",
  "potentialRisks": "Key risks or preparation pitfalls to avoid",
  "subtasks": [
    {
      "stepNumber": 1,
      "title": "Actionable Step Title",
      "description": "Specific guidance on what to complete in this step.",
      "suggestedDay": "Day 1",
      "estimatedDuration": "2 hours",
      "status": "pending"
    }
  ]
}`;

  try {
    const genAI = new GoogleGenerativeAI(apiKey.trim());
    const candidateModels = [modelName, 'gemini-3.8-flash', 'gemini-2.5-flash', 'gemini-1.5-flash'];
    const uniqueModels = [...new Set(candidateModels)];

    let lastError = null;

    // Retry loop across candidate models
    for (const modelToTry of uniqueModels) {
      for (let attempt = 1; attempt <= 2; attempt++) {
        try {
          const model = genAI.getGenerativeModel({
            model: modelToTry,
            systemInstruction,
            generationConfig: {
              responseMimeType: 'application/json',
              temperature: 0.3
            }
          });

          const timeoutPromise = new Promise((_, reject) =>
            setTimeout(() => reject(new Error('AI request timed out after 15 seconds')), 15000)
          );

          const resultPromise = model.generateContent(prompt);
          const result = await Promise.race([resultPromise, timeoutPromise]);
          const responseText = result.response.text();

          let cleanedJson = responseText.trim();
          if (cleanedJson.startsWith('```json')) {
            cleanedJson = cleanedJson.replace(/^```json/, '').replace(/```$/, '').trim();
          } else if (cleanedJson.startsWith('```')) {
            cleanedJson = cleanedJson.replace(/^```/, '').replace(/```$/, '').trim();
          }

          const parsed = JSON.parse(cleanedJson);

          if (!parsed || !Array.isArray(parsed.subtasks) || parsed.subtasks.length === 0) {
            throw new Error('AI returned an invalid subtask structure');
          }

          const formattedSubtasks = parsed.subtasks.map((step, idx) => ({
            id: `step-${Date.now()}-${idx + 1}`,
            stepNumber: step.stepNumber || idx + 1,
            title: step.title || `Step ${idx + 1}`,
            description: step.description || 'Actionable milestone toward completion.',
            suggestedDay: step.suggestedDay || `Day ${idx + 1}`,
            estimatedDuration: step.estimatedDuration || `${Math.max(1, Math.round((task.effortHours || 4) / parsed.subtasks.length))} hours`,
            status: 'pending'
          }));

          return {
            success: true,
            isAiGenerated: true,
            model: modelToTry,
            summary: parsed.summary || `AI roadmap for ${task.title}.`,
            analysis: parsed.analysis || `Analyzed for ${task.course || 'academic'} scope.`,
            startingAction: parsed.startingAction || 'Review assignment prompt and organize starter files.',
            potentialRisks: parsed.potentialRisks || 'Underestimating integration and debugging time.',
            subtasks: formattedSubtasks
          };
        } catch (err) {
          lastError = err;
          console.warn(`[DeadlineShield AI] Model "${modelToTry}" attempt ${attempt} failed:`, err.message);
          if (attempt === 1) await new Promise(r => setTimeout(r, 600)); // brief backoff before retry
        }
      }
    }

    console.warn('[DeadlineShield AI] All Gemini attempts failed. Using academic fallback template.');
    return generateFallbackBreakdown(
      task,
      `Gemini API call encountered an issue (${lastError ? lastError.message : 'Timeout/Unavailable'}). A verified academic template plan has been provided.`
    );
  } catch (err) {
    console.error('[DeadlineShield AI] Unexpected error during AI generation:', err.message);
    return generateFallbackBreakdown(task, `Unexpected service error: ${err.message}`);
  }
}

module.exports = {
  generateAiTaskBreakdown,
  generateFallbackBreakdown
};
