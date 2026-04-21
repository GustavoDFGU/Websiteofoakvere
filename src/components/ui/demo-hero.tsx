import { Hero } from "@/components/ui/animated-hero"

function HeroDemo({ navigateTo }: { navigateTo: (p: any) => void }) {
  return (
    <div className="block bg-white wood-texture min-h-[70vh] flex items-center">
      <Hero navigateTo={navigateTo} />
    </div>
  );
}

export { HeroDemo };
