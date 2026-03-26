"use client";

import { cn } from "@/lib/utils";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import type { AnalysisInput } from "@/types/analysis";

interface BirthDateStepProps {
  data: Partial<AnalysisInput>;
  onUpdate: (updates: Partial<AnalysisInput>) => void;
}

function getDaysInMonth(year?: number, month?: number): number {
  if (month === undefined) {
    return 31;
  }

  if (month === 2) {
    if (year === undefined) {
      return 29;
    }

    const isLeapYear = (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
    return isLeapYear ? 29 : 28;
  }

  if ([4, 6, 9, 11].includes(month)) {
    return 30;
  }

  return 31;
}

export function BirthDateStep({ data, onUpdate }: BirthDateStepProps) {
  const maxDays = getDaysInMonth(data.birthYear, data.birthMonth);

  return (
    <div className="flex flex-col gap-4.5">
      <div className="text-center">
        <h2 className="font-serif text-lg text-foreground md:text-xl">
          <span className="hand-underline">
            당신이 태어난 날을 알려주세요
          </span>
        </h2>
        <p className="mt-1.5 text-xs text-muted-foreground md:text-sm">
          생년월일은 사주 분석의 기초가 돼요
        </p>
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="birth-year" className="text-sm font-medium text-foreground font-hand">
          태어난 해
        </label>
        <Input
          id="birth-year"
          type="number"
          inputMode="numeric"
          placeholder="1990"
          min={1940}
          max={2025}
          value={data.birthYear ?? ""}
          onChange={(e) => {
            const val = e.target.value;
            const nextYear = val === "" ? undefined : Number(val);
            const nextMaxDays = getDaysInMonth(nextYear, data.birthMonth);

            onUpdate({
              birthYear: nextYear,
              birthDay:
                data.birthDay !== undefined && data.birthDay > nextMaxDays
                  ? undefined
                  : data.birthDay,
            });
          }}
          className="h-9 text-center text-base font-hand"
        />
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="flex flex-col gap-2">
          <label htmlFor="birth-month" className="text-sm font-medium text-foreground font-hand">
            월
          </label>
          <Select
            value={data.birthMonth?.toString() ?? ""}
            onValueChange={(val) => {
              const nextMonth = Number(val);
              const nextMaxDays = getDaysInMonth(data.birthYear, nextMonth);

              onUpdate({
                birthMonth: nextMonth,
                birthDay:
                  data.birthDay !== undefined && data.birthDay > nextMaxDays
                    ? undefined
                    : data.birthDay,
              });
            }}
          >
            <SelectTrigger id="birth-month" className="h-9 w-full wobbly-card text-sm">
              <SelectValue placeholder="월 선택" />
            </SelectTrigger>
            <SelectContent>
              {Array.from({ length: 12 }, (_, i) => i + 1).map((m) => (
                <SelectItem key={m} value={m.toString()}>
                  {m}월
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="birth-day" className="text-sm font-medium text-foreground font-hand">
            일
          </label>
          <Select
            value={data.birthDay?.toString() ?? ""}
            onValueChange={(val) => onUpdate({ birthDay: Number(val) })}
          >
            <SelectTrigger id="birth-day" className="h-9 w-full wobbly-card text-sm">
              <SelectValue placeholder="일 선택" />
            </SelectTrigger>
            <SelectContent>
              {Array.from({ length: maxDays }, (_, i) => i + 1).map((d) => (
                <SelectItem key={d} value={d.toString()}>
                  {d}일
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <fieldset className="flex flex-col gap-2 border-none p-0 m-0">
        <legend className="text-sm font-medium text-foreground font-hand">
          성별 <span className="text-muted-foreground">(선택)</span>
        </legend>
        <div className="flex gap-2">
          <Button
            type="button"
            variant={data.gender === "male" ? "primary-quirky" : "outline"}
            size="lg"
            aria-pressed={data.gender === "male"}
            className={cn(
              "h-9 flex-1 text-sm",
              data.gender === "male" && "ring-2 ring-primary/30"
            )}
            onClick={() =>
              onUpdate({ gender: data.gender === "male" ? undefined : "male" })
            }
          >
            남성
          </Button>
          <Button
            type="button"
            variant={data.gender === "female" ? "primary-quirky" : "outline"}
            size="lg"
            aria-pressed={data.gender === "female"}
            className={cn(
              "h-9 flex-1 text-sm",
              data.gender === "female" && "ring-2 ring-primary/30"
            )}
            onClick={() =>
              onUpdate({
                gender: data.gender === "female" ? undefined : "female",
              })
            }
          >
            여성
          </Button>
        </div>
      </fieldset>
    </div>
  );
}
