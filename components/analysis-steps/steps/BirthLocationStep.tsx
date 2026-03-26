"use client";

import { useState, useMemo } from "react";
import { cn } from "@/lib/utils";
import { Input } from "@/components/ui/input";
import { LOCATIONS, POPULAR_CITIES } from "@/data/locations";
import type { AnalysisInput } from "@/types/analysis";

interface BirthLocationStepProps {
  data: Partial<AnalysisInput>;
  onUpdate: (updates: Partial<AnalysisInput>) => void;
}

export function BirthLocationStep({
  data,
  onUpdate,
}: BirthLocationStepProps) {
  const [search, setSearch] = useState("");

  const filteredLocations = useMemo(() => {
    if (!search.trim()) return LOCATIONS;
    return LOCATIONS.filter((loc) => loc.name.includes(search.trim()));
  }, [search]);

  const popularLocations = LOCATIONS.filter((loc) =>
    POPULAR_CITIES.includes(loc.name)
  );

  const otherLocations = filteredLocations.filter(
    (loc) => !POPULAR_CITIES.includes(loc.name) && loc.name !== "해외"
  );

  const overseasLocation = LOCATIONS.find((loc) => loc.name === "해외");
  const showFiltered = search.trim().length > 0;

  return (
    <div className="flex flex-col gap-4.5">
      <div className="text-center">
        <h2 className="font-serif text-lg text-foreground md:text-xl">
          <span className="hand-underline">태어난 곳을 알려주세요</span>
        </h2>
        <p className="mt-1.5 text-xs text-muted-foreground md:text-sm">
          출생 환경을 반영한 사주 해석에 사용돼요
        </p>
      </div>

      <div>
        <label htmlFor="city-search" className="sr-only">
          도시 검색
        </label>
        <Input
          id="city-search"
          type="text"
          placeholder="도시 이름으로 검색..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="h-9 text-sm"
        />
      </div>

      <div className="flex max-h-44 flex-col gap-3 overflow-y-auto pr-1 md:max-h-52">
        {!showFiltered && (
          <div className="flex flex-col gap-1.5">
            <span className="text-xs font-hand text-muted-foreground/70 px-1">
              주요 도시
            </span>
            <div className="grid grid-cols-3 gap-1.5 sm:grid-cols-4">
              {popularLocations.map((loc) => (
                <CityButton
                  key={loc.name}
                  name={loc.name}
                  selected={data.birthCity === loc.name}
                  onClick={() => onUpdate({ birthCity: loc.name })}
                />
              ))}
            </div>
          </div>
        )}

        {(showFiltered ? filteredLocations : otherLocations).length > 0 && (
          <div className="flex flex-col gap-1.5">
            {!showFiltered && (
              <span className="text-xs font-hand text-muted-foreground/70 px-1">
                기타 도시
              </span>
            )}
            <div className="grid grid-cols-3 gap-1.5 sm:grid-cols-4">
              {(showFiltered
                ? filteredLocations.filter((loc) => loc.name !== "해외")
                : otherLocations
              ).map((loc) => (
                <CityButton
                  key={loc.name}
                  name={loc.name}
                  selected={data.birthCity === loc.name}
                  onClick={() => onUpdate({ birthCity: loc.name })}
                />
              ))}
            </div>
          </div>
        )}

        {showFiltered && filteredLocations.length === 0 && (
          <p className="text-center text-sm text-muted-foreground py-4">
            검색 결과가 없어요
          </p>
        )}

        {overseasLocation && (
          <div className="border-t border-border pt-3">
            <CityButton
              name="해외"
              selected={data.birthCity === "해외"}
              onClick={() => onUpdate({ birthCity: "해외" })}
              full
            />
          </div>
        )}
      </div>
    </div>
  );
}

function CityButton({
  name,
  selected,
  onClick,
  full = false,
}: {
  name: string;
  selected: boolean;
  onClick: () => void;
  full?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={selected}
      className={cn(
        "rounded-lg border px-2 py-1.5 text-xs transition-all md:text-sm",
        "wobbly-card",
        full && "col-span-full",
        selected
          ? "border-primary bg-primary/10 text-primary sticker-shadow font-medium ring-2 ring-primary/30"
          : "border-muted-foreground/20 text-foreground hover:border-primary/40 hover:bg-primary/5"
      )}
    >
      {name}
    </button>
  );
}
