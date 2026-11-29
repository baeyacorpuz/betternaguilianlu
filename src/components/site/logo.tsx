import { brand } from "@/data/site"
import { cn } from "@/lib/utils"

/**
 * Better Naguilian community emblem, badge: the Philippine sun rising behind the
 * foothills, the river and a truss bridge, in a ring lettered "Better Naguilian · La
 * Union". The emblem keeps its own colours (it is not recoloured per theme); the lockup
 * text takes the colour of a text utility (`text-primary`, `text-brand-foreground`).
 *
 * Decorative: the link that wraps it carries the accessible name. Master artwork and
 * exports live in docs/design/logo/emblem/; see docs/design/logo.md.
 */

const EMBLEM_SRC = "/emblem-badge.svg"

type LogoProps = {
  /** `full` is the emblem with the name and descriptor; `mark` is the emblem only. */
  variant?: "full" | "mark"
  /**
   * For tight rows like the header: below `sm` the name wraps onto two lines and the
   * descriptor is hidden, so the lockup fits a 320px screen beside the header controls.
   */
  collapse?: boolean
  /** Size with a height class (`h-11`); the badge is square and the text follows. */
  className?: string
}

export function Logo({ variant = "mark", collapse = false, className }: LogoProps) {
  if (variant === "mark") {
    return (
      <img
        src={EMBLEM_SRC}
        alt=""
        aria-hidden="true"
        width={240}
        height={240}
        className={cn("aspect-square w-auto", className)}
      />
    )
  }

  return (
    <span aria-hidden="true" className={cn("inline-flex items-center", collapse ? "gap-2 sm:gap-2.5" : "gap-2.5", className)}>
      <img src={EMBLEM_SRC} alt="" width={240} height={240} className="aspect-square h-full w-auto" />
      <span className="flex flex-col gap-1 leading-none">
        <span
          className={cn(
            "font-extrabold tracking-tight",
            collapse ? "w-min text-base leading-[1.05] sm:w-auto sm:text-lg sm:leading-none sm:whitespace-nowrap" : "text-lg whitespace-nowrap",
          )}
        >
          {brand.name}
        </span>
        <span className={cn("text-xs font-medium whitespace-nowrap", collapse && "hidden sm:block")}>{brand.descriptor}</span>
      </span>
    </span>
  )
}
