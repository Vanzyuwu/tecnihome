import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"
import { Slot } from "radix-ui"

/**
 * Botón base (shadcn/ui), adaptado a docs/: 48 px de alto mínimo (56 px el
 * grande), texto de 18 px en negrita, bordes de 12 px y foco visible.
 * El verde (`whatsapp`) se usa solo para WhatsApp.
 * Al tocarlo se hunde apenas (escala 0,98): respuesta inmediata, sin rebote.
 */
const buttonVariants = cva(
  "inline-flex shrink-0 items-center justify-center gap-2 rounded-boton text-lg font-bold whitespace-nowrap transition-[background-color,border-color,color,transform] duration-150 select-none active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-6",
  {
    variants: {
      variant: {
        whatsapp: "bg-whatsapp text-white hover:bg-whatsapp-hover",
        // Segunda opción de WhatsApp en la misma pantalla: sigue siendo verde (RNF-09)
        whatsappContorno: "border-2 border-whatsapp bg-background text-whatsapp hover:bg-whatsapp/10",
        primario: "bg-primary text-primary-foreground hover:bg-texto",
        contorno: "border-2 border-primary bg-background text-primary hover:bg-secondary",
        claro: "border-2 border-white/70 bg-transparent text-white hover:bg-white/10",
        link: "text-primary underline underline-offset-4 hover:decoration-2",
        // Panel: acciones secundarias sin borde (menú, volver, cerrar).
        fantasma: "text-texto hover:bg-secondary",
        // Panel: acción secundaria con borde gris (no compite con la principal).
        suave: "border-2 border-border bg-background text-texto hover:border-primary hover:text-primary",
        // Panel: borrar. Rojo con texto blanco (5,6:1).
        peligro: "bg-destructive text-white hover:bg-destructive/90",
      },
      size: {
        default: "min-h-12 px-5 max-[359px]:px-3",
        lg: "min-h-14 px-6 max-[359px]:px-2 max-[359px]:whitespace-normal",
        icono: "size-12",
      },
    },
    defaultVariants: {
      variant: "primario",
      size: "default",
    },
  }
)

function Button({
  className,
  variant,
  size,
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean
  }) {
  const Comp = asChild ? Slot.Root : "button"

  return (
    <Comp
      data-slot="button"
      data-variant={variant}
      data-size={size}
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }
