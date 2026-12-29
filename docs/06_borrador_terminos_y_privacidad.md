# Borrador: Términos, cambios y Privacidad

29/12/2026 · Tarea 3.2 · **BORRADOR. No está publicado en la página.**

Lo escribió Claude a partir de lo que la página realmente hace y de los datos ya confirmados por el dueño. **No es asesoría legal.** Antes de publicarlo, el dueño tiene que responder lo marcado con ❓ y conviene que lo revise alguien que conozca la Ley del Consumidor (N° 19.496) y la de datos personales (N° 19.628, modificada por la N° 21.719). SERNAC orienta gratis a las empresas de menor tamaño.

## Lo que hay que resolver antes de publicar

1. ❓ **Quién vende:** nombre completo o razón social, y un correo de contacto.
2. ❓ **Retracto.** En las compras a distancia la ley da, en general, 10 días para arrepentirse, con excepciones. Una venta cerrada por WhatsApp podría entrar ahí. Hay que confirmar cómo aplica a: productos enviados, productos ya instalados y productos hechos a medida.
3. ❓ **Garantía.** La página ofrece 6 meses y además "si no es lo que buscaba, se lo cambiamos". Confirmar que calza con la garantía legal y qué pasa si el producto ya fue instalado.
4. ❓ **Visita a terreno** de los productos a medida: ¿se cobra?, ¿se descuenta si compran?, ¿cuánto dura la cotización?
5. ❓ **Pagos:** ¿se paga todo antes o hay abono en los trabajos a medida?

---

## Términos y cambios (texto propuesto)

**Quién vende.** Tecnihome ayudando con sentido, de ❓[nombre], persona natural. Contacto: WhatsApp y teléfono +56 9 7381 2422, ❓[correo].

**Cómo se compra.** La página muestra productos y precios, pero no vende en línea. Usted cotiza por WhatsApp o por teléfono y ahí confirmamos el producto, el precio, el plazo y la forma de pago. La compra queda hecha cuando los dos estamos de acuerdo.

**Precios.** Están en pesos chilenos e incluyen IVA. En los productos a medida, el valor es referencial: el precio final se confirma después de la visita a terreno ❓[costo de la visita].

**Pagos.** Por transferencia, en efectivo o con link de pago con tarjeta, antes del envío o de la instalación. Le entregamos boleta o factura.

**Instalación.** En la Región Metropolitana, en hasta 10 días hábiles desde que confirmamos la compra.

**Envíos.** A todo Chile por Starken. El envío lo paga usted, según la tarifa de Starken a su ciudad.

**Garantía.** 6 meses para el producto y la instalación. Esto no reemplaza los derechos que le da la ley si un producto sale malo ❓[ajustar según el punto 3].

**Cambios y retracto.** Si el producto llega dañado o no es lo que buscaba, se lo cambiamos ❓[plazo y condiciones]. ❓[Derecho a retracto, según el punto 2].

**Reclamos.** Escríbanos y buscamos una solución. También puede acudir a SERNAC (sernac.cl).

---

## Privacidad (texto propuesto)

**No le pedimos datos en esta página.** No hay formularios, cuentas de clientes ni pagos en línea.

**Cuando toca un botón de WhatsApp**, se abre WhatsApp con un mensaje escrito. Nosotros recibimos solo lo que usted decida enviar, y lo usamos para responderle, cotizar y, si compra, instalar o enviar su producto. WhatsApp tiene sus propias reglas de privacidad.

**Contamos los toques en los botones de WhatsApp**, para saber qué productos interesan más. Guardamos el producto, la opción y la hora, sin su nombre ni su número. Para que nadie infle el conteo usamos un código calculado con su dirección de internet y su navegador: cambia cada día, no guardamos su dirección de internet y se borra después de 24 horas.

**Reseñas.** Solo publicamos las que el cliente autorizó, con su nombre o sus iniciales y su comuna. Si quiere que saquemos la suya, escríbanos.

**Quién nos presta servicios.** La base de datos está en Supabase (servidores en São Paulo, Brasil) y la página en ❓[hosting].

**Sus derechos.** Puede pedirnos ver, corregir o borrar sus datos escribiendo al +56 9 7381 2422 o a ❓[correo].

---

## Notas técnicas (para que lo escrito siga siendo cierto)

- La cookie de sesión existe solo en el panel del dueño (`/admin`), no para los visitantes.
- El código de los clics se borra en el siguiente clic que se registre después de 24 horas (`registrar_clic`). Si pasan días sin clics, un código puede quedar guardado más tiempo: hay que agregar una limpieza diaria antes de publicar este texto.
- Si se agregan estadísticas de visitas, un formulario o pagos en línea, este texto cambia.
