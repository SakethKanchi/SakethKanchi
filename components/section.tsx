import { RevealText } from "@/components/reveal";
import { cn } from "@/lib/utils";

export function Section({
  title,
  className,
  children,
  ...props
}: React.ComponentProps<"section"> & { id: string; title?: string }) {
  return (
    <section
      aria-labelledby={title ? `${props.id}-title` : undefined}
      className={cn("px-gutter py-20 md:py-28 lg:py-32", className)}
      {...props}
    >
      <div className="mx-auto max-w-6xl">
        {title && (
          <h2 id={`${props.id}-title`} className="mb-10 text-5xl md:mb-14 md:text-7xl">
            <RevealText>{title}</RevealText>
          </h2>
        )}
        {children}
      </div>
    </section>
  );
}
