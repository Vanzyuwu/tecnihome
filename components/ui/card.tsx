import * as React from "react"
import { cn } from "cn"

/**
 * Tarjeta (shadcn/ui), adaptada a docs/: bordes de 20 px, borde fino en
 * vez de sombra y texto de 18 px. Se dejaron solo las piezas que usamos.
 */
function Card({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card"
      className={cn(
        "flex flex-col overflow-hidden rounded-tarjeta border border-border bg-card text-card-foreground",
        className
      )}
      {...props}
    />
  )
}

function CardContent({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="card-content" className={cn("p-5", className)} {...props} />
}

export { Card, CardContent }
