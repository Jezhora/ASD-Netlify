'use client';

import { useRouter } from 'next/navigation';

import { type FormEvent, useState } from 'react';

import { PAGES } from '@/shared/config/pages-url.config';

export function useHeroSearch() {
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
    router.push(search ? `${PAGES.CATALOG}?${search}` : PAGES.CATALOG);
  }

  return { query, setQuery, onSubmit };
}
