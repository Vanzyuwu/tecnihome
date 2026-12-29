import "server-only";
import { cacheLife } from "next/cache";

/**
 * Cuánto dura en caché lo que se lee de la base. Se renueva al instante
 * cuando el panel guarda (updateTag) y, si nadie guarda, una vez al día.
 *
 * Si la base está caída o pausada, quien lee debe LANZAR el error: así Next
 * conserva la última copia buena y vuelve a intentar en la visita siguiente.
 * Devolver un valor de reemplazo taparía esa copia (por ejemplo, borraría de
 * la vista los textos del dueño). Por eso la copia vence recién al año.
 */
export function duracionBase() {
  cacheLife({ stale: 300, revalidate: 86_400, expire: 31_536_000 });
}
