'use client';

import { useRouter } from 'next/navigation';

import { type FormEvent, useState } from 'react';

export function useCatalogSearch(searchPath: string) {
  const router = useRouter();
  const [query, setQuery] = useState('');

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const oem = query.trim();
    const params = new URLSearchParams();

    if (oem) {
      params.set('oem', oem);
    }

    const search = params.toString();
    const href = search ? `${searchPath}?${search}` : searchPath;

    router.push(href);
  }

  return { query, setQuery, onSubmit };
}
