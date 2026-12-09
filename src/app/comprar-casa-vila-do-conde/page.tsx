import type { Metadata } from "next";
import Brand from "@/components/Brand";
import { getProperties } from "@/lib/server";
import { price, type Property } from "@/lib/properties";
import { vilaDoCondeListings, vilaDoCondePath } from "@/lib/vila-do-conde";

const title = "Comprar casa em Vila do Conde: Centro, Caxinas, Azurara e Mindelo";
const description = "Veja casas e apartamentos à venda em Vila do Conde e compare Centro, Caxinas, Azurara e Mindelo. Saiba o que verificar antes de marcar uma visita.";
export const metadata: Metadata = {
  title: title + " | Procuracasa",
  description,
  alternates: { canonical: vilaDoCondePath },
  openGraph: { title, description, url: vilaDoCondePath, locale: "pt_PT", type: "website" },
};
export const dynamic = "force-dynamic";

const zones = [
  { name: "Centro de Vila do Conde", text: "Se quer fazer o dia a dia a pé, experimente o percurso entre a casa, as lojas que usa e a estação de metro. Nas ruas do centro histórico, confirme também o estacionamento e o acesso ao prédio." },
  { name: "Caxinas", text: "Se a praia pesa na decisão, compare a primeira linha de mar com as ruas interiores. Durante a visita, verifique o vento, o ruído e o estado das janelas e das guardas das varandas." },
  { name: "Azurara", text: "Na margem sul do Ave, vale a pena comparar a zona da praia com a envolvente da igreja e o acesso à ponte. Faça os percursos que realmente vai usar: até à praia, ao centro ou ao trabalho." },
  { name: "Mindelo", text: "Uma casa junto à praia e outra perto da estação não servem necessariamente a mesma rotina. Se depender do metro, faça o percurso a pé antes da visita; se usar carro, confirme onde o pode deixar." },
];

export default async function ComprarCasaVilaDoConde() {
  let listings: Property[] = [];
  let unavailable = false;
  try {
    listings = vilaDoCondeListings(await getProperties());
  } catch {
    unavailable = true;
  }

  return <>
    <header className="header tool-header">
      <Brand />
      <nav aria-label="Navegação">
        <a href="/#imoveis">Todos os imóveis</a>
        <a className="nav-contact" href="/#contacto">Diga-nos o que procura ↗</a>
      </nav>
    </header>
    <main className="tools-main">
      <section className="tool-heading">
        <p className="eyebrow">GUIA LOCAL · GRANDE PORTO</p>
        <h1>Comprar casa em Vila do Conde</h1>
        <p>Compare Centro, Caxinas, Azurara e Mindelo e veja as casas e apartamentos à venda no catálogo da Procuracasa.</p>
        <div className="hero-actions">
          <a className="button" href="#imoveis-vila-do-conde">Ver imóveis disponíveis ↗</a>
          <a className="underlink" href="/#contacto">Diga-nos o que procura ↗</a>
        </div>
      </section>
      <section id="imoveis-vila-do-conde" aria-labelledby="vdc-imoveis">
        <h2 id="vdc-imoveis">Imóveis à venda em Vila do Conde</h2>
        {listings.length ? <div className="tools-grid">
          {listings.map((property) => (
            <a key={property.id} className="tool-card" href={`/imoveis/${property.id}`}>
              <p className="eyebrow">{property.location} · {property.property_type} T{property.bedrooms}</p>
              <h3>{property.title}</h3>
              <p>{price(property)} · {property.area} m²</p>
              <span className="underlink">Ver ficha do imóvel ↗</span>
            </a>
          ))}
        </div> : <div className="empty"><p>{unavailable
          ? "Não foi possível carregar os imóveis neste momento."
          : "De momento não há imóveis disponíveis desta zona no catálogo."} <a className="underlink" href="/#contacto">Diga-nos o que procura ↗</a></p></div>}
      </section>
      <section className="tool-cta" aria-labelledby="vdc-zonas">
        <div>
          <p className="eyebrow">ANTES DE MARCAR VISITA</p>
          <h2 id="vdc-zonas">Que zona encaixa melhor na sua rotina?</h2>
          <p>Comece pelo trajeto que vai fazer todos os dias: a praia, o metro e o centro podem pesar de maneira diferente na escolha.</p>
        </div>
      </section>
      <div className="tools-grid">
        {zones.map((zone) => <article className="tool-card" key={zone.name}>
          <h3>{zone.name}</h3><p>{zone.text}</p>
        </article>)}
      </div>
      <section className="tool-cta">
        <div>
          <p className="eyebrow">ACOMPANHAMENTO NA PROCURA</p>
          <h2>O imóvel certo ainda não apareceu?</h2>
          <p>Indique à Carla a zona, a tipologia, o orçamento e o que não quer dispensar. Se tiver uma casa para vender antes de comprar, diga-nos também.</p>
        </div>
        <div className="hero-actions">
          <a className="button" href="/#contacto">Enviar pedido de procura ↗</a>
          <a className="underlink" href="/ferramentas/checklist-visita">Preparar uma visita ↗</a>
        </div>
      </section>
    </main>
    <footer className="footer">
      <Brand />
      <div>
        <a href="/">Página inicial</a>
        <a href="/privacidade">Privacidade</a>
        <a href="/termos">Termos</a>
      </div>
    </footer>
  </>;
}
