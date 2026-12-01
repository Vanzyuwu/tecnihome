"use client"

import * as React from "react"
import { cn } from "cn"
import { Accordion as AccordionPrimitive } from "radix-ui"
import { PlusIcon } from "lucide-react"

/**
 * Acordeón (shadcn/ui + Radix), adaptado a docs/: cada pregunta es una
 * tarjeta de 64 px de alto como mínimo, con la pregunta en 22 px y un
 * "+ Ver respuesta" escrito (no solo un ícono). La respuesta se despliega
 * con una animación de altura corta; respeta "reducir movimiento".
 */
function Accordion({
  className,
  ...props
}: React.ComponentProps<typeof AccordionPrimitive.Root>) {
  return (
    <AccordionPrimitive.Root
      data-slot="accordion"
      className={cn("flex w-full flex-col gap-3", className)}
      {...props}
    />
  )
}

function AccordionItem({
  className,
  ...props
}: React.ComponentProps<typeof AccordionPrimitive.Item>) {
  return (
    <AccordionPrimitive.Item
      data-slot="accordion-item"
      className={cn(
        "rounded-tarjeta border border-border bg-background transition-colors duration-150 data-open:border-primary",
        className
      )}
      {...props}
    />
  )
}

function AccordionTrigger({
  className,
  children,
  ...props
}: React.ComponentProps<typeof AccordionPrimitive.Trigger>) {
  return (
    <AccordionPrimitive.Header className="flex">
      <AccordionPrimitive.Trigger
        data-slot="accordion-trigger"
        className={cn(
          "group/trigger flex min-h-16 flex-1 items-center justify-between gap-4 rounded-tarjeta px-5 py-3 text-left text-xl",
          className
        )}
        {...props}
      >
        {children}
        <span className="flex shrink-0 items-center gap-1 text-lg text-primary">
          <PlusIcon aria-hidden="true" className="size-6 transition-transform duration-200 group-aria-expanded/trigger:rotate-45" />
          <span className="hidden sm:inline group-aria-expanded/trigger:hidden">Ver respuesta</span>
          <span className="hidden sm:group-aria-expanded/trigger:inline">Cerrar</span>
        </span>
      </AccordionPrimitive.Trigger>
    </AccordionPrimitive.Header>
  )
}

function AccordionContent({
  className,
  children,
  ...props
}: React.ComponentProps<typeof AccordionPrimitive.Content>) {
  return (
    <AccordionPrimitive.Content
      data-slot="accordion-content"
      className="overflow-hidden data-open:animate-accordion-down data-closed:animate-accordion-up"
      {...props}
    >
      <div className={cn("max-w-[65ch] px-5 pb-5", className)}>{children}</div>
    </AccordionPrimitive.Content>
  )
}

export { Accordion, AccordionItem, AccordionTrigger, AccordionContent }
