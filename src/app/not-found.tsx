import Link from "next/link";
import { Kicker } from "@/components/atoms/kicker";
import { FighterSearch } from "@/components/molecules/fighter-search";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-24 text-center sm:px-6">
      <Kicker rule={false}>404</Kicker>
      <h1 className="headline mt-4 text-6xl text-bone sm:text-8xl">
        Tapped <span className="text-lime">out</span>
      </h1>
      <p className="mt-4 text-muted">This page doesn&apos;t exist, or the story was taken down.</p>
      <FighterSearch id="lost-search" className="mx-auto mt-10 max-w-md" />
      <Link href="/" className="mt-6 inline-flex min-h-11 items-center font-semibold text-lime underline-offset-4 hover:underline">
        Back to the front page
      </Link>
    </div>
  );
}
