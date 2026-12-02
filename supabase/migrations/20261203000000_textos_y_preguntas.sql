-- ════════════════════════════════════════════════════════════════════
-- Parte 3 del panel: textos editables, preguntas frecuentes y horario.
-- docs/05_panel_admin.md §2.6 y §4.
-- Se ejecuta una sola vez, después de las migraciones anteriores.
--
-- Los textos NO se cargan aquí: su texto por defecto vive en lib/textos.ts
-- y la tabla `textos` solo guarda lo que el dueño cambia. "Volver al texto
-- original" = borrar la fila.
-- ════════════════════════════════════════════════════════════════════

-- Cada pregunta puede llevar un link a la parte de Envíos que la explica.
alter table public.preguntas_frecuentes
  add column enlace text
    check (enlace is null or enlace in ('instalacion', 'regiones', 'pagos', 'garantia'));

-- Las 8 preguntas que ya tenía el inicio (mismo texto, mismo orden).
insert into public.preguntas_frecuentes (pregunta, respuesta, orden, enlace) values
  ('¿Cuánto se demoran en instalar?',
   'En la Región Metropolitana lo instalamos en un plazo de hasta 10 días hábiles.', 1, 'instalacion'),
  ('¿Instalan en mi comuna?',
   'Instalamos en todas las comunas de la Región Metropolitana. Si vive en otra región, le enviamos el producto con su manual de instalación.', 2, 'instalacion'),
  ('¿En qué muros se pueden instalar?',
   'Se instalan en muros de hormigón o ladrillo. En tabique se necesita un refuerzo interior; nuestro técnico revisa su muro antes de instalar.', 3, null),
  ('¿Envían a regiones?',
   'Sí. Lo enviamos a su domicilio por Starken (unas 48 horas), con un manual de instalación en PDF. El envío lo cobra Starken según su ciudad.', 4, 'regiones'),
  ('¿Cómo pago?',
   'Por transferencia, en efectivo o con link de pago con tarjeta. Se paga antes del envío o de la instalación, y le entregamos boleta o factura.', 5, 'pagos'),
  ('¿Qué cubre la garantía?',
   'La garantía dura 6 meses y cubre el producto y la instalación. Si algo falla después de ese plazo, la visita técnica cuesta $60.000.', 6, 'garantia'),
  ('¿Qué pasa si el producto llega dañado o no es lo que buscaba?',
   'Se lo cambiamos. Escríbanos por WhatsApp y lo coordinamos.', 7, 'garantia'),
  ('¿Atienden los fines de semana?',
   'No. Atendemos de lunes a viernes, de 9:00 a 19:00, y le respondemos en minutos dentro de ese horario.', 8, null);
