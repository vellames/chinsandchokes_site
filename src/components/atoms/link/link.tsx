'use client';

// eslint-disable-next-line no-restricted-imports -- the one place that wraps it
import NextLink from 'next/link';
import type { ComponentProps } from 'react';
import { localePath } from '@/core/locale';
import { useLocale } from '@/i18n/client';

type Props = Omit<ComponentProps<typeof NextLink>, 'href'> & { href: string };

/** A link to a page of ours, in the language of the page it is on. Use it instead of `next/link`. */
export function Link({ href, ...rest }: Props) {
  return <NextLink href={localePath(useLocale(), href)} {...rest} />;
}
