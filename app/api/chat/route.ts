import { anthropic } from '@ai-sdk/anthropic'
import { streamText } from 'ai'
import { TID_SYSTEM_PROMPT, TID_MODEL } from '@/lib/tid-system-prompt'

export const maxDuration = 30

export async function POST(req: Request) {
  const { messages } = await req.json()

  const result = streamText({
    model: anthropic(TID_MODEL),
    system: TID_SYSTEM_PROMPT,
    messages,
  })

  return result.toUIMessageStreamResponse()
}
