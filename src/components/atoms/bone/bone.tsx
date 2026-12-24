/**
 * A grey block that holds the place of something still loading. `className` gives it the size of what
 * it stands for; `part` names it (`data-bone`), so a skeleton can be read as a list of parts.
 */
export function Bone({ className = '', part }: { className?: string; part?: string }) {
  return <span aria-hidden="true" data-bone={part} className={`block bg-fill ${className}`} />;
}
