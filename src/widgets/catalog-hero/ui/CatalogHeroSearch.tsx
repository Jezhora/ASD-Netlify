'use client';

import { ArrowRight, Search } from 'lucide-react';

import { useId } from 'react';

import { Button } from '@/shared/ui/button';

import { useCatalogSearch } from '../model/useCatalogSearch';

type CatalogHeroSearchProps = {
  placeholder: string;
  label: string;
  fieldLabel: string;
  searchPath: string;
};

export function CatalogHeroSearch({
  placeholder,
  label,
  fieldLabel,
  searchPath,
}: CatalogHeroSearchProps) {
  const inputId = useId();
  const { query, setQuery, onSubmit } = useCatalogSearch(searchPath);

  return (
    <form
      className="bg-appPrimary shadow-shadowHard rounded-sidebar flex w-full max-w-3xl flex-col gap-2 p-2 md:flex-row md:items-center lg:max-w-4xl lg:rounded-full"
      onSubmit={onSubmit}
    >
      <label
        htmlFor={inputId}
        className="sr-only"
      >
        {fieldLabel}
      </label>
      <div className="flex min-w-0 flex-1 items-center gap-3 px-3 py-2 md:py-0 md:pr-2 md:pl-4">
        <Search
          aria-hidden="true"
          className="text-appSearchPlaceholder size-5 shrink-0"
        />
        <input
          id={inputId}
          value={query}
          placeholder={placeholder}
          className="text-textPrimary placeholder:text-appSearchPlaceholder w-full bg-transparent text-base leading-5 outline-none"
          onChange={(event) => setQuery(event.target.value)}
        />
      </div>
      <Button
        type="submit"
        className="w-full rounded-full px-6 py-3.5 md:w-auto md:px-7"
      >
        {label}
        <ArrowRight
          aria-hidden="true"
          className="size-4"
        />
      </Button>
    </form>
  );
}
