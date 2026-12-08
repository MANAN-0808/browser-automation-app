import type { Stagehand } from "@browserbasehq/stagehand"
import { z } from "zod/v4"

const StepPlanSchema = z.object({
  completed: z.boolean(),
  message: z.string(),
  nextAction: z.string().optional(),
})

const MAX_STEPS = 10

function parseStepPlan(raw: string) {
  const cleaned = raw
    .trim()
    .replace(/^```(?:json)?\s*/i, "")
    .replace(/\s*```$/, "")
  return StepPlanSchema.safeParse(JSON.parse(cleaned))
}

export async function agent({
  stagehand,
  instruction,
}: {
  stagehand: Stagehand
  instruction: string
}) {
  let lastMessage = ""
  const history: string[] = []

  for (let step = 0; step < MAX_STEPS; step++) {
    const historyBlock =
      history.length > 0
        ? `Actions already completed:\n${history.map((h, i) => `${i + 1}. ${h}`).join("\n")}\n`
        : ""

    const { data } = await stagehand.extract(
      `Goal: ${instruction}\n` +
        historyBlock +
        "Inspect the current page and respond with raw JSON only: " +
        '{"completed": boolean, "message": string, "nextAction"?: string}. ' +
        "Do not repeat actions that are already completed unless they clearly failed. " +
        "If the goal is already satisfied, set completed=true and summarize what was achieved in message. " +
        'Otherwise set completed=false, explain the next step in message, and provide a single atomic browser instruction in nextAction (e.g. "Click the sign in button").'
    )

    let parsed: ReturnType<typeof parseStepPlan>
    try {
      parsed = parseStepPlan(data.extraction)
    } catch {
      return {
        success: false,
        message: data.extraction || "Agent returned an invalid step plan.",
        completed: false,
      }
    }

    if (!parsed.success) {
      return {
        success: false,
        message: data.extraction || "Agent returned an invalid step plan.",
        completed: false,
      }
    }

    const plan = parsed.data
    lastMessage = plan.message

    if (plan.completed) {
      return {
        success: true,
        message: plan.message,
        completed: true,
      }
    }

    if (!plan.nextAction) {
      return {
        success: false,
        message: plan.message || "Agent could not determine a next action.",
        completed: false,
      }
    }

    const { data: actions } = await stagehand.observe(plan.nextAction)

    if (actions.length > 0) {
      for (const action of actions) {
        const actResult = await stagehand.act(action)
        if (!actResult.data.success) {
          return {
            success: false,
            message: actResult.data.message || plan.message,
            completed: false,
          }
        }
        history.push(`${action.description} (${actResult.data.message})`)
      }
    } else {
      const actResult = await stagehand.act(plan.nextAction)
      if (!actResult.data.success) {
        return {
          success: false,
          message: actResult.data.message || plan.message,
          completed: false,
        }
      }
      history.push(`${plan.nextAction} (${actResult.data.message})`)
    }
  }

  return {
    success: false,
    message:
      lastMessage || `Reached max steps (${MAX_STEPS}) without completing.`,
    completed: false,
  }
}
