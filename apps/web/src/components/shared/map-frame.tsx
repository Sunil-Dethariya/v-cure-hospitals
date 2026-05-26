import { siteConfig } from "@/data/site";

export function MapFrame() {
  return (
    <iframe
      title="V Cure Hospitals location map"
      src={siteConfig.mapEmbed}
      loading="lazy"
      referrerPolicy="no-referrer-when-downgrade"
      className="h-full min-h-[320px] w-full rounded-2xl border-0"
    />
  );
}
