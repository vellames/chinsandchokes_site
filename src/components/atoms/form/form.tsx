'use client';

// eslint-disable-next-line no-restricted-imports -- the one place that wraps it
import NextForm from 'next/form';
import type { ComponentProps } from 'react';
import { localePath } from '@/core/locale';
import { useLocale } from '@/i18n/client';

type Props = Omit<ComponentProps<typeof NextForm>, 'action'> & { action: string };

/** A search form that opens a page of ours, in the language of the page it is on. Use it instead of `next/form`. */
export function Form({ action, ...rest }: Props) {
  return <NextForm action={localePath(useLocale(), action)} {...rest} />;
}
