import { TodoCategory } from '../types/todo';

export const TODO_CATEGORIES: TodoCategory[] = [
  {
    id: 'entradas-parques',
    name: 'Entradas y Parques',
    description: 'Fechas clave de apertura de ventas para entradas de parques temáticos y atracciones.',
    items: [
      {
        id: 'task-oct-21-disney',
        categoryId: 'entradas-parques',
        text: '21, 22 y 23 de octubre de 2026 (07:00 h): Compra de entradas para Tokyo Disneyland desde su web oficial (para el 21, 22 y 23 de diciembre).'
      },
      {
        id: 'task-nov-usj-studio',
        categoryId: 'entradas-parques',
        text: 'Mediados/finales de noviembre de 2026: Monitorización y compra de entradas base (Studio Pass) de USJ (para la visita del 8 de enero). La web oficial bloquea los pases por cambio de temporada a partir del 1 de enero; revisar periódicamente hasta liberar el bloque de enero.'
      },
      {
        id: 'task-nov-usj-express',
        categoryId: 'entradas-parques',
        text: 'Noviembre de 2026: Monitorización y compra de pases rápidos (Express Pass) de USJ para asegurar la adquisición de los 4 pases Universal Express Pass 4 - Minions & Race para el 8 de enero, garantizando el mismo turno de acceso a Super Nintendo World.'
      },
      {
        id: 'task-dec-01-pokemon',
        categoryId: 'entradas-parques',
        text: '1 de diciembre de 2026 (10:00 h): Reserva de mesa en el Pokémon Café de Osaka (para la visita del 9 de enero).'
      },
      {
        id: 'task-jaxa-tour',
        categoryId: 'entradas-parques',
        text: 'Cuanto antes: Reservar la visita guiada de JAXA Tsukuba Space Center del 25 de diciembre (11:30 o 15:00) en tksc-spacedome.revn.jp. Plazas limitadas (40 por turno) y cierra 1 hora antes. ¥500 adultos solo en efectivo, menores de 18 gratis.'
      },
      {
        id: 'task-sakanasama-1225',
        categoryId: 'entradas-parques',
        text: 'Reservar la cena del 25 de diciembre en Sakanasama Kita-Senju (Gurunavi o teléfono 050-5486-5030): para 4 personas hacia las 17:45, preguntando por opción vegetariana y planta baja o ascensor.'
      }
    ]
  },
  {
    id: 'transporte-trenes',
    name: 'Transporte y Reservas',
    description: 'Reserva anticipada de autobuses de larga distancia, Shinkansen y tarjetas IC.',
    items: [
      {
        id: 'task-nov-28-bus-fuji',
        categoryId: 'transporte-trenes',
        text: '28 de noviembre de 2026 (02:00 h / a lo largo del día): Reserva de billetes de autobús Tokio → Fujikawaguchiko en Highwaybus o Japan Bus Online (para el 28 de diciembre).'
      },
      {
        id: 'task-nov-30-bus-takayama',
        categoryId: 'transporte-trenes',
        text: '30 de noviembre de 2026 (02:00 h / a lo largo del día): Reserva de billetes de autobús Fujikawaguchiko → Takayama en Nohi Bus (para el 30 de diciembre).'
      },
      {
        id: 'task-dec-02-train-kyoto',
        categoryId: 'transporte-trenes',
        text: '2 de diciembre de 2026: Reserva de tren Takayama → Kioto (Limited Express Hida + Shinkansen) (para el 2 de enero).'
      },
      {
        id: 'task-dec-07-shinkansen-osaka',
        categoryId: 'transporte-trenes',
        text: '7 de diciembre de 2026: Reserva de Shinkansen Kioto → Osaka en smartEX (para el 7 de enero) (opcional, opción de coger JR Special Rapid sin reserva previa).'
      },
      {
        id: 'task-dec-10-shinkansen-tokyo',
        categoryId: 'transporte-trenes',
        text: '10 de diciembre de 2026: Reserva de Shinkansen Osaka → Tokio en smartEX (para el 10 de enero).'
      },
      {
        id: 'task-dec-21-suica-child',
        categoryId: 'transporte-trenes',
        text: '21 de diciembre de 2026 (llegada a Haneda): Tramitación de tarjetas físicas Suica Child para los niños y traslado al Toy Story Hotel en Limousine Bus.'
      }
    ]
  },
  {
    id: 'documentacion-logistica',
    name: 'Documentación y Conectividad',
    description: 'Registro oficial de entrada en Japón, e-SIM y copias de seguridad.',
    items: [
      {
        id: 'task-nov-13-vjw',
        categoryId: 'documentacion-logistica',
        text: '13 de noviembre de 2026: Registro de pasaportes, vuelos y alojamiento en Visit Japan Web.'
      },
      {
        id: 'task-dec-esim-vjw',
        categoryId: 'documentacion-logistica',
        text: 'Diciembre de 2026 (días previos al vuelo): Activación de eSIM (Ubigi) y guardado de capturas/PDF de los códigos QR de Visit Japan Web.'
      }
    ]
  }
];
