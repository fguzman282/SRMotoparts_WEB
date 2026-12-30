import type { APIRoute } from 'astro';
import { NOMBRE, WHATSAPP, INSTAGRAM } from '../config';

export const GET: APIRoute = ({ site }) => {
  const url = site ? new URL('/', site).href : '/';
  const texto = `# ${NOMBRE}

> Venta de repuestos originales para motos KTM en Argentina, con envíos a todo el país. Ubicados en Buenos Aires. Se consulta por WhatsApp indicando el modelo y el año de la moto y qué repuesto se busca.

## Datos del negocio
- Rubro: repuestos originales para motos KTM
- Ubicación: Buenos Aires, Argentina
- Alcance: envíos a todo el país
- Atención y consultas: WhatsApp ${WHATSAPP}
- Instagram: ${INSTAGRAM}
- Idioma: español rioplatense

## Páginas
- [Inicio](${url}): presentación del negocio y contacto por WhatsApp

## Aclaración
KTM es una marca de terceros. ${NOMBRE} no es concesionario oficial de KTM.
`;
  return new Response(texto, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
