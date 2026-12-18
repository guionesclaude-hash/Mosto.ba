// Datos del local.
export const site = {
  name: "Mosto",
  tagline: "Bar de vinos y platitos",
  city: "B1653 Villa Ballester, Provincia de Buenos Aires",
  address: "Lavalle 2780",
  hours: [
    { days: "Martes a viernes", time: "19:30 a 00:00" },
    { days: "Sábado", time: "19:30 a 00:30" },
    { days: "Domingo y lunes", time: "Cerrado" },
  ],
  // Formato internacional sin "+": 54 (Argentina) + 9 (celular) + 11 3288 6610.
  whatsappNumber: "5491132886610",
  whatsappLabel: "11 3288-6610",
  instagramUrl: "https://www.instagram.com/mosto.ba",
  instagramLabel: "@mosto.ba",
} as const;

export function whatsappLink(message = "¡Hola Mosto! Quiero reservar una mesa.") {
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
