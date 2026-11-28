import { brand } from "@/data/site"
import { cn } from "@/lib/utils"

/**
 * Better Naguilian community emblem, ringless: the Philippine sun rising behind the
 * foothills, the river and a truss bridge, on a curved base. The emblem keeps its own
 * colours (it is not recoloured per theme); the lockup text takes the colour of a text
 * utility (`text-primary`, `text-brand-foreground`).
 *
 * Decorative: the link that wraps it carries the accessible name. Master artwork and
 * exports live in docs/design/logo/emblem/; see docs/design/logo.md.
 */

const EMBLEM_SRC = "/emblem.svg"

type LogoProps = {
  /** `full` is the emblem with the name and descriptor; `mark` is the emblem only. */
  variant?: "full" | "mark"
  /** Size with a height class (`h-9`); the emblem keeps its 172:138 ratio and the text follows. */
  className?: string
}

export function Logo({ variant = "mark", className }: LogoProps) {
  if (variant === "mark") {
    return (
      <img
        src={EMBLEM_SRC}
        alt=""
        aria-hidden="true"
        width={172}
        height={138}
        className={cn("aspect-[172/138] w-auto", className)}
      />
    )
  }

  return (
    <span aria-hidden="true" className={cn("inline-flex items-center gap-2.5", className)}>
      <img src={EMBLEM_SRC} alt="" width={172} height={138} className="aspect-[172/138] h-full w-auto" />
      <span className="flex flex-col gap-1 leading-none">
        <span className="text-lg font-extrabold tracking-tight whitespace-nowrap">{brand.name}</span>
        <span className="text-xs font-medium whitespace-nowrap">{brand.descriptor}</span>
      </span>
    </span>
  )
}
