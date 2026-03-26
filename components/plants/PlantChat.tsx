"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import type { Plant } from "@/types/plant";
import { getElementLabel, ELEMENT_BG_CLASSES, ELEMENT_TEXT_CLASSES } from "@/data/elements";
import { cn } from "@/lib/utils";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface PlantChatProps {
  plant: Plant;
  className?: string;
}

type ChatRole = "user" | "assistant";

interface ChatMessage {
  id: string;
  role: ChatRole;
  content: string;
}

const MAX_HISTORY_MESSAGES = 10;

function createMessage(role: ChatRole, content: string): ChatMessage {
  return {
    id: `${role}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    role,
    content,
  };
}

export function PlantChat({ plant, className }: PlantChatProps) {
  const initialGreeting = useMemo(
    () =>
      plant.persona?.greeting ?? `${plant.nameKo}이야. 궁금한 거 있으면 편하게 물어봐.`,
    [plant.nameKo, plant.persona?.greeting],
  );

  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([
    createMessage("assistant", initialGreeting),
  ]);
  const [isResponding, setIsResponding] = useState(false);
  const [currentResponse, setCurrentResponse] = useState("");
  const [typedStreamText, setTypedStreamText] = useState("");
  const [error, setError] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const scrollKey = `${messages.length}-${typedStreamText.length}-${isResponding ? 1 : 0}-${open ? 1 : 0}`;

  useEffect(() => {
    setMessages([createMessage("assistant", initialGreeting)]);
    setInput("");
    setTypedStreamText("");
    setCurrentResponse("");
    setError(null);
    setIsResponding(false);
  }, [initialGreeting]);

  useEffect(() => {
    if (!isResponding) {
      return;
    }

    if (typedStreamText.length >= currentResponse.length) {
      const content = currentResponse.trim();
      if (content) {
        setMessages((prev) => [...prev, createMessage("assistant", content)].slice(-MAX_HISTORY_MESSAGES));
      }
      setTypedStreamText("");
      setCurrentResponse("");
      setIsResponding(false);
      return;
    }

    const timer = window.setTimeout(() => {
      setTypedStreamText(currentResponse.slice(0, typedStreamText.length + 1));
    }, 14);

    return () => window.clearTimeout(timer);
  }, [currentResponse, isResponding, typedStreamText]);

  useEffect(() => {
    void scrollKey;
    const container = scrollRef.current;
    if (!container) {
      return;
    }

    container.scrollTop = container.scrollHeight;
  }, [scrollKey]);

  const handleSend = async () => {
    const userInput = input.trim();
    if (!userInput || isResponding) {
      return;
    }

    const history = messages.slice(-MAX_HISTORY_MESSAGES);
    const apiMessages = [
      ...history.map((msg) => ({ role: msg.role, content: msg.content })),
      { role: "user" as const, content: userInput },
    ];

    setMessages((prev) => [...prev, createMessage("user", userInput)].slice(-MAX_HISTORY_MESSAGES));
    setInput("");
    setTypedStreamText("");
    setCurrentResponse("");
    setError(null);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          plantId: plant.id,
          messages: apiMessages,
        }),
      });

      if (!response.ok) {
        throw new Error("채팅 중 오류가 발생했습니다.");
      }

      const json = (await response.json()) as { response: string };
      setCurrentResponse(json.response);
      setIsResponding(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "채팅 중 오류가 발생했습니다.");
      setIsResponding(false);
    }
  };

  return (
    <div className={cn("w-full max-w-2xl", className)}>
      {!open && (
        <Button variant="outline" onClick={() => setOpen(true)}>
          {plant.nameKo} · 이 식물과 대화하기
        </Button>
      )}

      {open && (
        <Card>
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between gap-3">
              <CardTitle className="font-serif text-lg">{plant.nameKo}</CardTitle>
              <div className="flex items-center gap-2">
                <Badge
                  className={cn(
                    "border-transparent",
                    ELEMENT_BG_CLASSES[plant.element],
                    ELEMENT_TEXT_CLASSES[plant.element],
                  )}
                >
                  {getElementLabel(plant.element)}
                </Badge>
                <Button
                  size="icon-sm"
                  variant="ghost"
                  onClick={() => setOpen(false)}
                  aria-label="대화 접기"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    aria-hidden="true"
                  >
                    <path d="M6 6L18 18" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M18 6L6 18" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </Button>
              </div>
            </div>
          </CardHeader>

          <CardContent className="space-y-3">
            <div
              ref={scrollRef}
              className="max-h-[300px] space-y-2 overflow-y-auto rounded-lg border border-border/70 bg-background/70 p-3"
            >
              {messages.map((message) => (
                <motion.div
                  key={message.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2 }}
                  className={cn(
                    "flex",
                    message.role === "user" ? "justify-end" : "justify-start",
                  )}
                >
                  <div
                    className={cn(
                      "max-w-[90%] rounded-lg px-3 py-2 text-sm leading-relaxed",
                      message.role === "user"
                        ? "bg-primary text-primary-foreground"
                        : "bg-muted text-foreground font-hand",
                    )}
                  >
                    {message.content}
                  </div>
                </motion.div>
              ))}

              {isResponding && (
                <div className="flex justify-start">
                  <div className="max-w-[90%] rounded-lg bg-muted px-3 py-2 text-sm leading-relaxed text-foreground font-hand">
                    {typedStreamText}
                    <span className="ml-0.5 inline-block h-4 w-[1px] animate-pulse bg-foreground/80 align-middle" />
                  </div>
                </div>
              )}
            </div>

            {error && <p className="text-xs text-destructive">{error}</p>}

            <div className="flex items-center gap-2">
              <Input
                value={input}
                onChange={(event) => setInput(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === "Enter") {
                    event.preventDefault();
                    handleSend();
                  }
                }}
                disabled={isResponding}
                placeholder={`${plant.nameKo}에게 물어보세요`}
              />
              <Button size="icon" onClick={handleSend} disabled={isResponding || input.trim().length === 0}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                  <path d="M21 3L10 14" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M21 3L14 21L10 14L3 10L21 3Z" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <span className="sr-only">보내기</span>
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
