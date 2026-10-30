export interface ConversationTurn {
  question: string;
  answer: string;
}

export const MAX_CONVERSATION_TURNS = 4;
export const MAX_ASSISTANT_BODY_BYTES = 32_768;

export function isConversationHistory(value: unknown): value is ConversationTurn[] {
  return Array.isArray(value) && value.length <= MAX_CONVERSATION_TURNS &&
    value.every((turn: unknown) => {
      if (typeof turn !== "object" || turn === null || Array.isArray(turn)) return false;
      return "question" in turn && typeof turn.question === "string" &&
        turn.question.trim().length > 0 && turn.question.length <= 500 &&
        "answer" in turn && typeof turn.answer === "string" &&
        turn.answer.trim().length > 0 && turn.answer.length <= 1500;
    });
}
