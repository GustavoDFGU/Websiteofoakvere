import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { MoveRight, PhoneCall } from "lucide-react";
import { Button } from "@/components/ui/button";

function Hero({ navigateTo }: { navigateTo: (p: any) => void }) {
  const [titleNumber, setTitleNumber] = useState(0);
  const titles = useMemo(
    () => ["un sueño", "precisión", "elegancia", "durabilidad", "maestría"],
    []
  );

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      if (titleNumber === titles.length - 1) {
        setTitleNumber(0);
      } else {
        setTitleNumber(titleNumber + 1);
      }
    }, 2000);
    return () => clearTimeout(timeoutId);
  }, [titleNumber, titles]);

  return (
    <div className="w-full">
      <div className="max-w-7xl mx-auto px-12">
        <div className="flex gap-8 py-20 lg:py-40 items-center justify-center flex-col">
          <div>
            <Button variant="secondary" size="sm" className="gap-4 border border-white/10 uppercase tracking-widest text-[9px]">
              Calidad que trasciende fronteras <MoveRight className="w-4 h-4" />
            </Button>
          </div>
          <div className="flex gap-4 flex-col text-white">
            <h1 className="text-6xl md:text-8xl max-w-4xl tracking-tighter text-center font-bold">
              <span className="">Su hogar merece</span>
              <span className="relative flex w-full justify-center overflow-hidden text-center md:pb-4 md:pt-1">
                &nbsp;
                {titles.map((title, index) => (
                  <motion.span
                    key={index}
                    className="absolute font-serif italic text-white font-normal"
                    initial={{ opacity: 0, y: "-100" }}
                    transition={{ type: "spring", stiffness: 50 }}
                    animate={
                      titleNumber === index
                        ? {
                            y: 0,
                            opacity: 1,
                          }
                        : {
                            y: titleNumber > index ? -150 : 150,
                            opacity: 0,
                          }
                    }
                  >
                    {title}
                  </motion.span>
                ))}
              </span>
            </h1>

            <p className="text-lg md:text-xl leading-relaxed tracking-tight text-white/60 max-w-2xl text-center font-light">
              Closets, cocinas y muebles diseñados con estándares de Estados Unidos
              y fabricados con la maestría artesanal de México. Transformamos espacios para una vida mejor.
            </p>
          </div>
          <div className="flex flex-row gap-3 pt-4">
            <Button size="lg" className="gap-4 uppercase" variant="outline" onClick={() => navigateTo("contact")}>
              Agendar Cita <PhoneCall className="w-4 h-4" />
            </Button>
            <Button size="lg" className="gap-4 uppercase" onClick={() => navigateTo("projects")}>
              Ver Proyectos <MoveRight className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

export { Hero };
