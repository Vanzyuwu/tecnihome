import type { InputHTMLAttributes, ReactNode } from "react";

/**
 * Campo de formulario del panel: etiqueta visible (nunca solo placeholder),
 * ayuda opcional y error en palabras simples, conectados con aria para
 * lectores de pantalla. Texto de 18 px y alto de 56 px (docs/05 §1).
 */
export function Campo({
  id,
  etiqueta,
  ayuda,
  error,
  accesorio,
  ...props
}: InputHTMLAttributes<HTMLInputElement> & {
  id: string;
  etiqueta: string;
  ayuda?: ReactNode;
  error?: string;
  accesorio?: ReactNode;
}) {
  const descripciones = [ayuda ? `${id}-ayuda` : null, error ? `${id}-error` : null].filter(Boolean).join(" ") || undefined;
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="font-bold">
        {etiqueta}
      </label>
      {ayuda && (
        <p id={`${id}-ayuda`} className="text-muted-foreground">
          {ayuda}
        </p>
      )}
      <div className="flex gap-2">
        <input
          id={id}
          aria-invalid={error ? true : undefined}
          aria-describedby={descripciones}
          className={`min-h-14 w-full min-w-0 rounded-boton border-2 bg-background px-4 text-lg focus-visible:border-primary ${
            error ? "border-destructive" : "border-input"
          }`}
          {...props}
        />
        {accesorio}
      </div>
      {error && (
        <p id={`${id}-error`} className="font-bold text-destructive">
          {error}
        </p>
      )}
    </div>
  );
}

/** Mensaje de estado del panel (éxito, error o información), anunciado a lectores de pantalla. */
export function Mensaje({ tipo, children }: { tipo: "exito" | "error" | "info"; children: ReactNode }) {
  const estilos = {
    exito: "border-primary bg-primary/5", // el verde queda solo para WhatsApp
    error: "border-destructive bg-destructive/10",
    info: "border-primary bg-secondary",
  }[tipo];
  return (
    <p role={tipo === "error" ? "alert" : "status"} className={`rounded-boton border-2 px-4 py-3 font-bold ${estilos}`}>
      {children}
    </p>
  );
}
