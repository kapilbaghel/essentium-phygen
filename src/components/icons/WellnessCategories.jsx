"use client";

import {
  PainIcon,
  SleepIcon,
  EnergyIcon,
  LiverIcon,
  SunProtectionIcon,
  AntiAgeing,
  HairIcon,
} from "@/components/icons/svg-icon";

const categories = [
  {
    name: "Joint & Muscle Pain",
    icon: PainIcon,
  },
  {
    name: "Sleep & Stress Support",
    icon: SleepIcon,
  },
  {
    name: "Energy & Immunity",
    icon: EnergyIcon,
  },
  {
    name: "Liver & Gut Support",
    icon: LiverIcon,
  },
  {
    name: "Sun Protection",
    icon: SunProtectionIcon,
  },
  {
    name: "Anti Ageing",
    icon: AntiAgeing,
  },
  {
    name: "Hair Care",
    icon: HairIcon,
  },
];

export default function WellnessCategories() {
  return (
  <section className="w-full bg-transparent px-4 pt-5 pb-2 md:px-8 lg:px-14">
      <div className="mx-auto max-w-[1250px]">
        <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-4 lg:grid-cols-7">

          {categories.map((category) => {
            const Icon = category.icon;

            return (
              <div
                key={category.name}
                className="group flex flex-col items-center text-center"
              >
                {/* SVG Icon */}
                <div className="flex h-[72px] w-[72px] items-center justify-center">
                  <Icon className="h-[62px] w-[62px]" />
                </div>

                {/* Category Name */}
                <p className="mt-3 whitespace-nowrap text-[12px] font-medium text-[#111111] transition-colors duration-300 group-hover:text-[#1F6B3A]">
                  {category.name}
                </p>
              </div>
            );
          })}

        </div>
      </div>
    </section>
  );
}