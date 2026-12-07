/* =============================================================
   stackdigital — datos de marca
   Editá este archivo para cambiar textos, casos y contacto.
   ============================================================= */
(function () {
  "use strict";

  window.__BRAND__ = {
    name: "stackdigital",
    tagline: "Web, contenido y publicidad para profesionales",

    contact: {
      whatsapp: "5491173499877",
      whatsappLabel: "11 7349-9877",
      whatsappMsg: "Hola! Vi la web y quiero que veamos mi caso.",
      instagram: "stackdigital.arg",
      instagramUrl: "https://www.instagram.com/stackdigital.arg/"
    },

    // Caso con datos reales — Administrador de anuncios de Meta, un mes de campaña
    caso: {
      cliente: "Liza Lencería",
      periodo: "un mes",
      publicacion: "https://www.instagram.com/p/DgFb_8ylPVA/",
      fuente: "Administrador de anuncios de Meta",
      metricas: [
        { valor: 634,    sufijo: "",  label: "conversaciones iniciadas" },
        { valor: 115,    sufijo: " mil", label: "personas vieron los anuncios" },
        { valor: 360,    prefijo: "$", label: "por cada conversación" },
        { valor: 21,     sufijo: "", label: "consultas por día, promedio" }
      ]
    },

    proyectos: [
      {
        nombre: "Lumen",
        rubro: "Estudio dental",
        tipo: "Sitio web",
        anio: "2026",
        nota: "Odontología en Palermo. Web de una página con turnos por WhatsApp.",
        img: "assets/img/caso-lumen.webp",
        url: ""
      },
      {
        nombre: "Duck Argentina",
        rubro: "Indumentaria deportiva",
        tipo: "Sitio web",
        anio: "2026",
        nota: "Tienda con catálogo, clubes y carrito.",
        img: "assets/img/caso-duck.webp",
        url: "https://duckargentina.com/"
      },
      {
        nombre: "Espacio Sil Ragolia",
        rubro: "Nutrición, deporte y estética",
        tipo: "Sitio web",
        anio: "2026",
        nota: "Servicios y reserva de turnos online.",
        img: "assets/img/caso-silragolia.webp",
        url: "https://espaciosilragolia.com/"
      },
      {
        nombre: "Liza Lencería",
        rubro: "Lencería",
        tipo: "Tienda online + Meta Ads",
        anio: "2026",
        nota: "Manejamos toda su venta online. 634 consultas por WhatsApp en un mes.",
        img: "assets/img/caso-liza.webp",
        url: ""
      }
    ]
  };
})();
