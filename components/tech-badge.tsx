import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { techIcons } from "@/lib/tech-icons";

const LOGOS = `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/logos`;

function Logo({ file, className = "" }: { file: string; className?: string }) {
  return (
    <Image
      src={`${LOGOS}/${file}.svg`}
      alt=""
      width={20}
      height={20}
      className={`size-5 shrink-0 object-contain ${className}`}
    />
  );
}

export function TechBadge({ name }: { name: string }) {
  const tech = techIcons[name];
  return (
    <Badge variant="secondary" className="gap-2">
      {tech && "icon" in tech && <tech.icon aria-hidden className="size-5! text-primary" />}
      {tech && "logo" in tech && !tech.themed && <Logo file={tech.logo} />}
      {tech && "logo" in tech && tech.themed && (
        <>
          <Logo file={`${tech.logo}-on-dark`} className="hidden dark:block" />
          <Logo file={`${tech.logo}-on-light`} className="dark:hidden" />
        </>
      )}
      {name}
    </Badge>
  );
}
