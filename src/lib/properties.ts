export const propertyTypes = [
  "Apartamento",
  "Moradia",
  "Terreno",
  "Loja",
  "Escritório",
  "Armazém",
  "Outro",
] as const;
export type PropertyType = (typeof propertyTypes)[number];
export function isResidential(type: string) {
  return type === "Apartamento" || type === "Moradia";
}
export type Property = {
  id: string;
  title: string;
  seo_title?: string | null;
  zone_slug?: string | null;
  location: string;
  price: number;
  property_type: PropertyType;
  bedrooms: number;
  area: number;
  operation: "Venda" | "Arrendamento";
  status: "disponivel" | "reservado" | "vendido" | "rascunho";
  description: string;
  photos: string[];
  agency: string;
  ami: string;
  reference: string;
  energy: string;
};
export const locations = [
  "Vila do Conde",
  "Matosinhos",
  "Leça da Palmeira",
  "Azurara",
  "Mindelo",
  "Aver-o-Mar",
  "Foz do Douro",
  "Lordelo do Ouro",
  "Nevogilde",
  "Massarelos",
];
export const price = (p: Property) =>
  new Intl.NumberFormat("pt-PT", {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: 0,
  }).format(p.price) + (p.operation === "Arrendamento" ? " / mês" : "");

export const zones = [
  {slug:"leca-da-palmeira",name:"Leça da Palmeira",parent:"matosinhos"},
  {slug:"azurara",name:"Azurara",parent:"vila-do-conde"},
  {slug:"mindelo",name:"Mindelo",parent:"vila-do-conde"},
  {slug:"aver-o-mar",name:"Aver-o-Mar"},
  {slug:"matosinhos",name:"Matosinhos"},
  {slug:"vila-do-conde",name:"Vila do Conde"},
] as const;
export function zoneFor(p: Property) {
  const explicit = zones.find(z=>z.slug===p.zone_slug);
  const location = p.location.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z0-9]+/g,"-");
  return explicit ?? zones.find(z=>("-"+location+"-").includes("-"+z.slug+"-"));
}
export function inZone(p: Property, slug: string) {
  const z = zoneFor(p);
  return p.status === "disponivel" && !!z && (z.slug === slug || ("parent" in z && z.parent === slug));
}
export function zoneLink(name: string) {
  const zone = zones.find(z=>z.name===name);
  return zone ? "/zonas/"+zone.slug : "#contacto";
}
