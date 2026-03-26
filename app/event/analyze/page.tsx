'use client';

import { useEffect, useCallback, useState } from 'react';
import { useRouter } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import { PageShell } from '@/components/layout/PageShell';
import { Section } from '@/components/layout/Section';
import { Blob } from '@/components/quirky/Blob';
import { Reveal } from '@/components/motion/Reveal';
import { FloatingElement } from '@/components/motion/FloatingElement';
import { Sticker } from '@/components/quirky/Sticker';
import { WobblyFrame } from '@/components/quirky/WobblyFrame';
import { ELEMENTS, ELEMENT_KEYS } from '@/types/element';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { saveAnalysis } from '@/lib/analysisStorage';
import type { AnalysisInput, AnalysisResult } from '@/types/analysis';

const LOADING_STAGES = [
  '사주팔자 해석 중',
  '오행 균형 계산 중',
  '부족한 기운 탐색 중',
  '당신만의 리딩 생성 중',
] as const;

const LOADING_HANJA = ['木', '火', '土', '金', '水'] as const;

export default function AnalyzePage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loadingStage, setLoadingStage] = useState(0);

  const handleSubmit = useCallback(
    async (data: AnalysisInput) => {
      setIsLoading(true);
      setError(null);

      try {
        const response = await fetch('/api/analyze', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(data),
        });

        if (!response.ok) {
          throw new Error('분석 중 오류가 발생했습니다.');
        }

        const json = await response.json();
        saveAnalysis(json.analysisId, {
          ...json.result,
          reading: json.reading,
        });

        await new Promise((resolve) => {
          setTimeout(resolve, 1500);
        });

        router.push(`/event/result?id=${json.analysisId}`);
      } catch (err) {
        setError(err instanceof Error ? err.message : '알 수 없는 오류');
        setIsLoading(false);
      }
    },
    [router],
  );

  useEffect(() => {
    if (!isLoading) {
      return;
    }

    const timer = window.setInterval(() => {
      setLoadingStage((prev) => (prev + 1) % LOADING_STAGES.length);
    }, 500);

    return () => window.clearInterval(timer);
  }, [isLoading]);

  const handleRetry = useCallback(() => {
    setError(null);
    setIsLoading(false);
    setLoadingStage(0);
  }, []);

  return (
    <PageShell showFooter={false} className="overflow-hidden">
      <Blob
        variant={2}
        size={320}
        color="var(--color-primary)"
        className="pointer-events-none fixed -top-20 -right-28 opacity-[0.06] blur-sm"
      />
      <Blob
        variant={3}
        size={260}
        color="var(--color-accent)"
        className="pointer-events-none fixed bottom-10 -left-24 opacity-[0.05] blur-sm"
      />

      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden="true">
        {ELEMENT_KEYS.map((key, i) => (
          <FloatingElement
            key={key}
            className="absolute"
            amplitude={5}
            duration={5 + i * 0.8}
            delay={i * 0.6}
          >
            <span
              className="font-serif font-bold text-foreground select-none"
              style={{
                position: 'absolute',
                top: `${15 + i * 16}%`,
                ...(i % 2 === 0 ? { left: `${5 + i * 3}%` } : { right: `${5 + i * 3}%` }),
                opacity: 0.04,
                fontSize: `${1.2 + i * 0.3}rem`,
              }}
            >
              {ELEMENTS[key].hanja}
            </span>
          </FloatingElement>
        ))}
      </div>

      <Section className="flex min-h-[calc(100svh-3rem)] flex-col items-center justify-center py-5 md:py-6">
        {!isLoading && !error && (
          <>
            <Reveal>
              <div className="mb-5 text-center">
                <Sticker variant="rounded" rotate={-1} className="mx-auto mb-3 inline-block px-3 py-1">
                  <span className="font-hand text-xs text-primary">3분이면 충분해요</span>
                </Sticker>
                <h1 className="font-serif text-2xl font-bold tracking-tight text-foreground md:text-3xl">
                  내 오행 분석하기
                </h1>
                <p className="mt-2 text-sm text-muted-foreground">
                  생년월일과 태어난 곳만 알려주세요
                </p>
                <p className="mt-1 font-hand text-[11px] text-muted-foreground/40">
                  당신의 사주팔자를 읽어볼게요
                </p>
              </div>
            </Reveal>

            <div className="w-full max-w-md">
              <Reveal delay={0.15}>
                <WobblyFrame thickness={1}>
                  <div className="rounded-2xl bg-card/80 p-1 backdrop-blur-sm">
                    <div className="p-8 text-center">
                      <p className="text-muted-foreground">오행 분석 폼이 여기에 표시됩니다.</p>
                      <Button 
                        onClick={() => handleSubmit({ 
                          birthYear: 1990, 
                          birthMonth: 1, 
                          birthDay: 1, 
                          birthHour: 12, 
                          birthCity: '서울' 
                        })}
                        className="mt-4"
                      >
                        분석 시작 (테스트)
                      </Button>
                    </div>
                  </div>
                </WobblyFrame>
              </Reveal>
            </div>
          </>
        )}

        {isLoading && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mx-auto w-full max-w-xs"
          >
            <Card className="relative overflow-hidden p-5 text-center md:p-7" quirky>
              <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
                {LOADING_HANJA.map((char, i) => (
                  <FloatingElement
                    key={char}
                    className="absolute"
                    amplitude={8}
                    duration={3 + i * 0.5}
                    delay={i * 0.3}
                  >
                    <span
                      className="font-serif text-2xl font-bold select-none"
                      style={{
                        position: 'absolute',
                        top: `${10 + i * 18}%`,
                        ...(i % 2 === 0 ? { left: '8%' } : { right: '8%' }),
                        opacity: 0.06,
                        color: ELEMENTS[ELEMENT_KEYS[i]].cssVar,
                      }}
                    >
                      {char}
                    </span>
                  </FloatingElement>
                ))}
              </div>

              <div className="relative z-10">
                <div className="mx-auto mb-5 flex items-center justify-center">
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
                    className="size-8 rounded-full border-[3px] border-primary/20 border-t-primary md:size-9"
                  />
                </div>

                <div className="relative h-7 overflow-hidden">
                  <AnimatePresence mode="wait">
                    <motion.p
                      key={loadingStage}
                      initial={{ y: 20, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={{ y: -20, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="absolute inset-0 font-hand text-sm text-foreground md:text-lg"
                    >
                      {LOADING_STAGES[loadingStage]}
                    </motion.p>
                  </AnimatePresence>
                </div>

                <div className="mt-4 flex items-center justify-center gap-1.5">
                  {LOADING_STAGES.map((stage, i) => (
                    <motion.div
                      key={stage}
                      className="size-2 rounded-full"
                      animate={{
                        backgroundColor: i <= loadingStage
                          ? 'var(--color-primary)'
                          : 'color-mix(in oklch, var(--color-foreground) 15%, transparent)',
                        scale: i === loadingStage ? 1.3 : 1,
                      }}
                      transition={{ duration: 0.2 }}
                    />
                  ))}
                </div>

                <Sticker variant="rounded" rotate={2} className="mx-auto mt-4 inline-block">
                  <span className="px-3 py-1 font-hand text-xs text-muted-foreground/60">
                    기운 정렬 중
                  </span>
                </Sticker>
              </div>
            </Card>
          </motion.div>
        )}

        {error && (
          <Reveal>
            <Card className="mx-auto max-w-sm p-6 text-center" quirky>
              <Sticker variant="circle" rotate={-5} className="mx-auto mb-4">
                <span className="flex h-14 w-14 items-center justify-center font-serif text-2xl text-muted-foreground/50">
                  ?
                </span>
              </Sticker>
              <p className="font-hand text-lg text-foreground">
                분석 중 문제가 생겼어요
              </p>
              <p className="mt-2 text-sm text-muted-foreground">
                {error}
              </p>
              <p className="mt-1 font-hand text-xs text-muted-foreground/50">
                우주의 기운이 잠시 흔들렸나봐요
              </p>
              <Button onClick={handleRetry} className="mt-5 h-10" variant="default">
                다시 시도하기
              </Button>
            </Card>
          </Reveal>
        )}
      </Section>
    </PageShell>
  );
}
