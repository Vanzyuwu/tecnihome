import type { TextareaHTMLAttributes } from "react";

/**
 * Texto largo del panel, con contador visible ("120 de 300 letras").
 * Si se pasa del límite, el contador lo dice en palabras y en rojo
 * (docs/05 §2.6). Mismas reglas que Campo: etiqueta, ayuda y error con aria.
 */
export function AreaTexto({
  id,
  etiqueta,
  ayuda,
  error,
  maximo,
  value,
  ...props
}: TextareaHTMLAttributes<HTMLTextAreaElement> & {
  id: string;
  etiqueta: string;
  ayuda?: string;
  error?: string;
  maximo: number;
  value: string;
}) {
  const largo = value.length;
  const pasado = largo - maximo;
  const descripciones = [ayuda && `${id}-ayuda`, `${id}-contador`, error && `${id}-error`].filter(Boolean).join(" ");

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
      <textarea
        id={id}
        value={value}
        rows={4}
        aria-invalid={error || pasado > 0 ? true : undefined}
        aria-describedby={descripciones}
        className={`w-full rounded-boton border-2 bg-background px-4 py-3 text-lg focus-visible:border-primary ${
          error || pasado > 0 ? "border-destructive" : "border-input"
        }`}
        {...props}
      />
      <p id={`${id}-contador`} className={pasado > 0 ? "font-bold text-destructive" : "text-muted-foreground"}>
        {pasado > 0 ? `Se pasó por ${pasado} ${pasado === 1 ? "letra" : "letras"}.` : `${largo} de ${maximo} letras`}
      </p>
      {error && (
        <p id={`${id}-error`} className="font-bold text-destructive">
          {error}
        </p>
      )}
    </div>
  );
}
