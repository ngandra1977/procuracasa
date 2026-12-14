import type { zones } from "./properties";
import type { Locale } from "./i18n/shared";

export const labels = {
  pt:["Casas e apartamentos em","Imóveis disponíveis","Procura casa em","Ainda não temos imóveis disponíveis nesta zona.","Olá, Carla! Procuro casa em"],
  en:["Homes in","Available properties","Looking for a home in","We currently have no properties available here.","Hello Carla! I am looking for a home in"],
  fr:["Maisons et appartements à","Biens disponibles","Vous cherchez un logement à","Aucun bien disponible ici pour le moment.","Bonjour Carla ! Je cherche un logement à"],
  de:["Häuser und Wohnungen in","Verfügbare Immobilien","Sie suchen ein Zuhause in","Derzeit sind hier keine Immobilien verfügbar.","Hallo Carla! Ich suche ein Zuhause in"],
  es:["Casas y pisos en","Inmuebles disponibles","¿Buscas casa en","De momento no hay inmuebles disponibles en esta zona.","¡Hola, Carla! Busco casa en"]
};
export const guide: Record<typeof zones[number]["slug"],Record<Locale,string>> = {
  "vila-do-conde":{
    pt:"Entre o mercado municipal e a frente ribeirinha do Ave, o centro convida a fazer as compras a pé. Se trabalha no Porto, experimente o percurso da casa até à estação de Vila do Conde, na linha B do metro. Para viver mais perto da praia a sul do rio, compare Azurara e Mindelo.",
    en:"Walk from the municipal market to the Ave riverfront to explore the town centre. For a Porto commute, try the walk to Vila do Conde station on metro line B. Compare Azurara and Mindelo for beach life south of the river.",
    fr:"Du marché municipal aux quais de l’Ave, découvrez le centre à pied. Pour aller à Porto, testez le trajet jusqu’à la station Vila do Conde sur la ligne B. Au sud du fleuve, comparez les plages d’Azurara et de Mindelo.",
    de:"Vom Markt bis zum Ufer des Ave lässt sich das Zentrum zu Fuß erkunden. Wer nach Porto pendelt, sollte den Weg zur Metrostation Vila do Conde an der Linie B testen. Südlich des Flusses liegen die Strände von Azurara und Mindelo.",
    es:"Recorre a pie el centro desde el mercado municipal hasta la ribera del Ave. Para ir a Oporto, prueba el camino a la estación de Vila do Conde de la línea B. Al sur del río, compara las playas de Azurara y Mindelo."
  },
  azurara:{
    pt:"Na margem sul do Ave, o núcleo histórico e a praia de Azurara oferecem rotinas diferentes. Antes da visita, trace dois percursos a partir da casa, um até à estação de metro de Azurara e outro pela ponte até ao comércio do centro de Vila do Conde.",
    en:"On the south bank of the Ave, the old village and Azurara beach offer different daily routines. Check two routes from the property, one to Azurara metro station and one across the bridge to the shops in Vila do Conde.",
    fr:"Sur la rive sud de l’Ave, la vie diffère entre le vieux village et la plage d’Azurara. Testez les trajets vers le métro d’Azurara et, de l’autre côté du pont, vers les commerces de Vila do Conde.",
    de:"Am Südufer des Ave unterscheiden sich der alte Ortskern und der Strand von Azurara im Alltag. Prüfen Sie die Wege zur Metrostation Azurara und über die Brücke zu den Geschäften in Vila do Conde.",
    es:"En la orilla sur del Ave, el casco antiguo y la playa de Azurara ofrecen ritmos distintos. Comprueba el camino al metro de Azurara y el que cruza el puente hacia las tiendas de Vila do Conde."
  },
  mindelo:{
    pt:"Os passadiços da Reserva Ornitológica de Mindelo são um ponto de partida para passeios junto às dunas. A estação de metro de Mindelo, na linha B, fica para o interior. Experimente o trajeto até à estação e às lojas da zona num dia útil.",
    en:"The boardwalks in Mindelo Bird Reserve offer walks by the dunes. Mindelo metro station on line B is inland. Try the route to the station and local shops on a weekday.",
    fr:"Les passerelles de la réserve ornithologique de Mindelo longent les dunes. La station Mindelo de la ligne B est à l’intérieur des terres. Testez le trajet vers le métro et les commerces en semaine.",
    de:"Holzstege führen durch die Dünenlandschaft im Vogelschutzgebiet Mindelo. Die Metrostation Mindelo der Linie B liegt landeinwärts. Testen Sie den Weg zur Station und zu den Geschäften an einem Werktag.",
    es:"Las pasarelas de la reserva ornitológica de Mindelo invitan a pasear junto a las dunas. La estación de Mindelo de la línea B está hacia el interior. Prueba el trayecto al metro y a las tiendas entre semana."
  },
  "leca-da-palmeira":{
    pt:"Da Piscina das Marés à Boa Nova, a marginal oferece um percurso a pé à beira-mar. Se faz compras ou trabalha em Matosinhos, teste a travessia da ponte móvel de Leixões à hora habitual e verifique que autocarros servem a sua rua.",
    en:"Walk along the seafront from Piscina das Marés to Boa Nova. If you work or shop in Matosinhos, try crossing the Leixões drawbridge at your usual travel time and check local bus stops.",
    fr:"Longez la mer de la Piscina das Marés à Boa Nova. Si vous travaillez ou faites vos courses à Matosinhos, testez le pont mobile de Leixões à votre heure habituelle et repérez les arrêts de bus.",
    de:"Die Promenade führt von der Piscina das Marés bis Boa Nova. Wer in Matosinhos arbeitet oder einkauft, sollte die bewegliche Brücke von Leixões zur üblichen Uhrzeit testen und die Bushaltestellen prüfen.",
    es:"Pasea junto al mar desde la Piscina das Marés hasta Boa Nova. Si trabajas o compras en Matosinhos, prueba el puente móvil de Leixões a tu hora habitual y localiza las paradas de autobús."
  },
  matosinhos:{
    pt:"Em Matosinhos Sul, pode combinar a praia com o acesso ao Porto pela linha A do metro. Mais a norte, em torno do Mercado Municipal, encontra comércio tradicional e restaurantes. Visite a rua ao fim do dia para avaliar o ruído e o estacionamento.",
    en:"Matosinhos Sul pairs the beach with metro line A to Porto. Further north, explore the shops and restaurants around the municipal market. Visit in the evening to check noise and parking.",
    fr:"Matosinhos Sul associe la plage à la ligne A du métro vers Porto. Plus au nord, découvrez les commerces et restaurants du marché municipal. Revenez le soir pour évaluer le bruit et le stationnement.",
    de:"Matosinhos Sul verbindet Strandnähe mit der Metrolinie A nach Porto. Weiter nördlich liegen Läden und Restaurants rund um den Markt. Prüfen Sie abends die Geräuschkulisse und die Parkplatzsituation.",
    es:"Matosinhos Sul combina playa y acceso a Oporto por la línea A del metro. Al norte hay tiendas y restaurantes junto al mercado municipal. Vuelve al anochecer para comprobar el ruido y el aparcamiento."
  },
  "aver-o-mar":{
    pt:"A norte do centro da Póvoa de Varzim, a marginal de Aver-o-Mar acompanha a costa até à praia de Fragosa. Compare o passeio junto ao mar com o caminho até ao comércio na zona da EN13. Se usa o metro, confirme a ligação de autocarro à estação da Póvoa.",
    en:"North of central Póvoa de Varzim, walk along the seafront to Fragosa beach. Compare the coastal walk with the trip to shops near the EN13. Check bus connections to Póvoa metro station.",
    fr:"Au nord du centre de Póvoa de Varzim, longez la mer jusqu’à la plage de Fragosa. Comparez cette promenade au trajet vers les commerces de la EN13. Vérifiez les bus vers le métro de Póvoa.",
    de:"Nördlich des Zentrums von Póvoa de Varzim führt die Promenade zum Strand von Fragosa. Vergleichen Sie den Weg am Meer mit dem zu den Geschäften an der EN13. Prüfen Sie die Busverbindung zur Metro in Póvoa.",
    es:"Al norte del centro de Póvoa de Varzim, el paseo marítimo llega a la playa de Fragosa. Compara ese recorrido con el camino al comercio de la EN13. Comprueba los autobuses al metro de Póvoa."
  }
};
