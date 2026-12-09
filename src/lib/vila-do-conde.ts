import type { Property } from "./properties";

export const vilaDoCondePath = "/comprar-casa-vila-do-conde";

export function vilaDoCondeListings(properties: readonly Property[]) {
  return properties.filter((property) =>
    property.status === "disponivel" &&
    property.operation === "Venda" &&
    (property.property_type === "Apartamento" || property.property_type === "Moradia") &&
    /(?:^|[^a-z])(vila do conde|mindelo|azurara|caxinas)(?:$|[^a-z])/.test(
      property.location.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase(),
    ),
  );
}
