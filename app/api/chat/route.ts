import { getPlantById } from "@/data/plants";
import { generateChatResponse } from "@/lib/chat-responder";

type ChatMessage = {
  role: "user" | "assistant";
  content: string;
};

interface ChatRequestBody {
  plantId: string;
  messages: ChatMessage[];
}

function isValidChatMessage(value: unknown): value is ChatMessage {
  if (!value || typeof value !== "object") {
    return false;
  }

  const data = value as Record<string, unknown>;
  return (
    (data.role === "user" || data.role === "assistant") &&
    typeof data.content === "string" &&
    data.content.trim().length > 0
  );
}

function isValidRequestBody(value: unknown): value is ChatRequestBody {
  if (!value || typeof value !== "object") {
    return false;
  }

  const data = value as Record<string, unknown>;
  if (typeof data.plantId !== "string" || data.plantId.trim().length === 0) {
    return false;
  }

  if (!Array.isArray(data.messages) || data.messages.length === 0) {
    return false;
  }

  return data.messages.every((message) => isValidChatMessage(message));
}

export async function POST(request: Request): Promise<Response> {
  let payload: unknown;

  try {
    payload = await request.json();
  } catch {
    return Response.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  if (!isValidRequestBody(payload)) {
    return Response.json({ error: "Invalid input payload" }, { status: 400 });
  }

  const plantId = payload.plantId.trim();
  const plant = getPlantById(plantId);
  if (!plant) {
    return Response.json({ error: "Invalid plantId" }, { status: 400 });
  }

  const messages = payload.messages
    .slice(-10)
    .map((message) => ({ role: message.role, content: message.content.trim() }));
  const lastMessage = messages.filter((message) => message.role === "user").slice(-1)[0];

  if (!lastMessage) {
    return Response.json({ error: "No user message provided" }, { status: 400 });
  }

  const response = generateChatResponse({
    plant,
    userMessage: lastMessage.content,
    history: messages,
  });

  return Response.json({ response });
}
