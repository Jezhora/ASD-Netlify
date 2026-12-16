'use client';

import { ArrowRight, Hash, Search } from 'lucide-react';

import { useId } from 'react';

import { Button } from '@/shared/ui/button';

import { heroContent, heroMobileContent } from '../config/content';
import { useHeroSearch } from '../model/useHeroSearch';

export function HeroMobileSearch() {
  const inputId = useId();
  const { query, setQuery, onSubmit } = useHeroSearch();

  return (
    <form
      className="bg-appPrimary shadow-shadowHard rounded-sidebar mb-4 flex w-full flex-col gap-3 p-4"
      onSubmit={onSubmit}
    >
      <label
        htmlFor={inputId}
        className="text-appSearchPlaceholder flex items-center gap-2 text-sm leading-5"
      >
        <Search
          aria-hidden="true"
          className="size-4 shrink-0"
        />
        {heroMobileContent.searchLabel}
      </label>
      <div className="bg-appButtonLight rounded-sidebar flex items-center gap-2 px-4 py-3">
        <input
          id={inputId}
          value={query}
          placeholder={heroMobileContent.searchPlaceholder}
          className="text-textPrimary placeholder:text-appSearchPlaceholder w-full bg-transparent text-base leading-5 outline-none"
          onChange={(event) => setQuery(event.target.value)}
        />
        <Hash
          aria-hidden="true"
          className="text-appSearchPlaceholder size-4 shrink-0"
        />
      </div>
      <Button
        type="submit"
        className="rounded-sidebar w-full py-3.5"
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
