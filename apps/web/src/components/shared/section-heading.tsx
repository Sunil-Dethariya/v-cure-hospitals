import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description?: string;
  centered?: boolean;
  className?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  centered,
  className,
}: SectionHeadingProps) {
  return (
    <div className={cn("max-w-3xl", centered && "mx-auto text-center", className)}>
      <Badge className="mb-4 rounded-full border-sky-100 bg-sky-50 px-4 py-1 text-[#0D5C91] shadow-none hover:bg-sky-50">
        {eyebrow}
      </Badge>
      <h2 className="font-heading text-3xl font-semibold leading-tight text-[#08283b] sm:text-4xl lg:text-5xl">
        {title}
      </h2>
      {description ? (
        <p className="mt-4 text-base leading-7 text-slate-600 sm:text-lg">{description}</p>
      ) : null}
    </div>
  );
}
