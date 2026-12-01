// components/home/Features.tsx
import { Cpu, ShieldCheck, Truck, Headphones } from "lucide-react";

const features = [
  {
    icon: Cpu,
    title: "High Performance",
    description:
      "Latest CPUs and GPUs optimized for competitive gaming, streaming, and content creation.",
  },
  {
    icon: ShieldCheck,
    title: "Built & Stress-Tested",
    description:
      "Every system undergoes rigorous thermal burn-in benchmarks before packing.",
  },
  {
    icon: Truck,
    title: "India-Wide Delivery",
    description:
      "Secure, insured shipping across India with real-time tracking and white-glove setup.",
  },
  {
    icon: Headphones,
    title: "Expert Support",
    description:
      "Hardware consultation before purchase and priority technician assistance after delivery.",
  },
];

export default function Features() {
  return (
    <section className="border-t border-zinc-900 bg-black px-4 py-6 sm:px-6 sm:py-12 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-4 sm:mb-8 text-center">
          <p className="mb-1 text-[10px] sm:text-xs font-bold uppercase tracking-[3px] text-red-500">
            Why Choose Zen PCs
          </p>
          <h2 className="text-xl sm:text-4xl font-black text-white">
            Built For Gamers & Creators
          </h2>
        </div>

        <div className="grid grid-cols-2 gap-2.5 sm:gap-6 lg:grid-cols-4">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.title}
                className="rounded-2xl border border-zinc-800 bg-zinc-900/40 p-3.5 sm:p-6 transition hover:border-zinc-700"
              >
                <div className="mb-2.5 sm:mb-4 inline-flex rounded-xl bg-red-600/10 p-2 sm:p-3 text-red-500">
                  <Icon className="h-4 w-4 sm:h-5 sm:w-5" />
                </div>
                <h3 className="mb-1 sm:mb-2 text-xs sm:text-base font-bold text-white">
                  {feature.title}
                </h3>
                <p className="text-[11px] sm:text-xs leading-relaxed text-zinc-400">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
