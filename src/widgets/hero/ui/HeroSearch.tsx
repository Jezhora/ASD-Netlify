'use client';

import { ArrowRight, Search } from 'lucide-react';

import { useId } from 'react';

import { Button } from '@/shared/ui/button';

import { heroContent } from '../config/content';
import { useHeroSearch } from '../model/useHeroSearch';

export function HeroSearch() {
  const inputId = useId();
  const { query, setQuery, onSubmit } = useHeroSearch();

  return (
    <form
      className="bg-appPrimary border-appSearchBorder shadow-shadowSoft md:rounded-sidebar flex w-full items-center gap-2 border-2 p-2 lg:rounded-full"
      onSubmit={onSubmit}
    >
      <label
        htmlFor={inputId}
        className="sr-only"
      >
        OEM номер
      </label>
      <div className="flex min-w-0 flex-1 items-center gap-3 pr-2 pl-4">
        <Search
          aria-hidden="true"
          className="text-appSecondary size-5 shrink-0"
        />
        <input
          id={inputId}
          value={query}
          placeholder={heroContent.searchPlaceholder}
          className="text-textPrimary placeholder:text-appSearchPlaceholder w-full bg-transparent text-base leading-5 outline-none"
          onChange={(event) => setQuery(event.target.value)}
        />
      </div>
      <Button
        type="submit"
        className="rounded-full px-7 py-3.5"
      >
        {heroContent.searchLabel}
        <ArrowRight
          aria-hidden="true"
          className="size-4"
        />
      </Button>
    </form>
  );
}
