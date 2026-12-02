/**
 * Anuncios para redes sociales que se descargan desde /admin.
 * Imágenes en private/publicidad/ (JPG para publicar y una miniatura WEBP).
 * Para agregar uno: guarda las dos imágenes con el mismo nombre base y añade una entrada aquí.
 */

export type Anuncio = {
  id: string;
  /** Nombre base del archivo en private/publicidad/ (sin extensión). */
  file: string;
  title: string;
  copy: string;
};

const cierre = `📍 Santiago Ixcuintla, Nayarit y comunidades cercanas.

Ahora puedes consultar nuestros servicios y solicitar atención directamente desde nuestra página:

👉 https://lumbreras-si.vercel.app/

Lumbreras Servicios Integrales
Tu hogar en buenas manos.`;

export const anuncios: Anuncio[] = [
  {
    id: "aire-acondicionado",
    file: "lumbreras-aire-acondicionado",
    title: "Aire acondicionado",
    copy: `¿Tu aire acondicionado ya no enfría como antes? ❄️

En Lumbreras Servicios Integrales te ayudamos con:

✅ Instalación de minisplits.
✅ Limpieza y mantenimiento.
✅ Revisión de fallas.

${cierre}`,
  },
  {
    id: "limpieza-tinacos",
    file: "lumbreras-limpieza-tinacos",
    title: "Limpieza de tinacos",
    copy: `¿Cuándo fue la última vez que limpiaste tu tinaco? 💧

Con el tiempo, los tinacos acumulan suciedad y sedimentos que pueden afectar la calidad del agua de tu hogar.

En Lumbreras Servicios Integrales te ayudamos con:

✅ Limpieza de tinacos.
✅ Desinfección de depósitos de agua.
✅ Eliminación de suciedad y sedimentos.

${cierre}`,
  },
  {
    id: "plomeria-fugas",
    file: "lumbreras-plomeria-fugas",
    title: "Plomería y fugas",
    copy: `¿Tienes una fuga de agua o problemas con tus tuberías? 🚰

No dejes que una pequeña fuga se convierta en un problema mayor.

En Lumbreras Servicios Integrales te ayudamos con:

✅ Reparación de fugas de agua.
✅ Instalación y reparación de tuberías.
✅ Instalación de llaves y accesorios.
✅ Revisión de problemas de plomería.

${cierre}`,
  },
  {
    id: "electricidad",
    file: "lumbreras-electricidad",
    title: "Electricidad",
    copy: `¿Tienes problemas con la instalación eléctrica de tu hogar? ⚡

Cuida tu hogar y a tu familia manteniendo tus instalaciones eléctricas en buenas condiciones.

En Lumbreras Servicios Integrales te ayudamos con:

✅ Instalaciones eléctricas.
✅ Reparación de fallas eléctricas.
✅ Instalación de contactos y apagadores.
✅ Instalación de lámparas e iluminación.

${cierre}`,
  },
];
