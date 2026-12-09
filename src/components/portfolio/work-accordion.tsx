"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { WORK_EXPERIENCE } from "@/lib/portfolio-data";

export function WorkAccordion() {
  return (
    <section id="work" className="scroll-mt-16 flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold tracking-[-0.25px] text-foreground">
          Experience
        </h2>
      </div>

      <Accordion multiple={false} className="gap-3">
        {WORK_EXPERIENCE.map((item) => (
          <AccordionItem
            key={item.id}
            value={item.id}
            className="rounded-md border border-border bg-card px-3 not-last:border-b"
          >
            <AccordionTrigger className="min-w-0 flex-wrap items-center gap-x-3 gap-y-1 py-3 hover:no-underline">
              <div className="flex min-w-0 flex-1 items-center gap-3">
                <Avatar className="size-11 shrink-0 bg-card">
                  <AvatarFallback className="bg-transparent text-xs font-medium text-foreground">
                    {item.initials}
                  </AvatarFallback>
                </Avatar>
                <div className="flex min-w-0 flex-1 flex-col text-left">
                  <span className="max-w-full truncate text-base font-semibold tracking-[-0.15px] text-foreground">
                    {item.company}
                  </span>
                  <span className="max-w-full truncate text-xs font-normal text-muted-foreground">
                    {item.role}
                  </span>
                </div>
              </div>

              <span className="order-last w-full shrink-0 text-left text-xs font-normal whitespace-nowrap text-muted-foreground tabular-nums max-sm:pl-14 sm:order-none sm:w-auto">
                {item.period}
              </span>
            </AccordionTrigger>

            <AccordionContent className="pb-3 pl-14 text-xs leading-[18px] text-muted-foreground text-pretty">
              {item.description}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  );
}
