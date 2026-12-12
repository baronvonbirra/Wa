// Lista inicial de compras. Los ids son fijos para que varios dispositivos no dupliquen los elementos al sincronizar.
export interface DefaultWishItem {
  id: string;
  name: string;
}

export const DEFAULT_WISHLIST: DefaultWishItem[] = [
  { id: 'wish-01', name: 'Chanclas' },
  { id: 'wish-02', name: 'Bolso' },
  { id: 'wish-03', name: 'Jabonera' },
  { id: 'wish-04', name: 'Pandora' },
  { id: 'wish-05', name: 'Pandora Cristi' },
  { id: 'wish-06', name: '"Algo de Disney" para Tere' },
  { id: 'wish-07', name: 'Regalo cumple Dani???' },
  { id: 'wish-08', name: 'Orión algo de Disney/Mario' },
  { id: 'wish-09', name: 'Maqueta' },
  { id: 'wish-10', name: 'Mantelería casa' },
  { id: 'wish-11', name: 'Manga Junji Ito' },
  { id: 'wish-12', name: 'Decoración terraza' },
  { id: 'wish-13', name: 'Taza' },
  { id: 'wish-14', name: 'Cartelitos templos' },
  { id: 'wish-15', name: 'Camiseta chula' },
  { id: 'wish-16', name: 'Decoración navidad' },
  { id: 'wish-17', name: 'Ivankov' },
  { id: 'wish-18', name: 'Platitos de soja' },
  { id: 'wish-19', name: 'Platitos de comer' }
];
