import { notFound } from 'next/navigation';

/** Every address goes through `[locale]`, so one that matches no page lands here: show our "not found". */
export function generateStaticParams() {
  return [{ rest: ['not-found'] }];
}

export default function UnknownPage(): never {
  notFound();
}
