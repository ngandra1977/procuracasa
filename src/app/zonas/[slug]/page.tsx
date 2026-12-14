import { notFound } from "next/navigation";
import Brand from "@/components/Brand";
import Catalogue from "@/components/Catalogue";
import Contact from "@/components/Contact";
import DirectContacts from "@/components/DirectContacts";
import { getLocale, localizePage, localizedMetadata } from "@/lib/i18n/server";
import { zones, inZone } from "@/lib/properties";
import { guide, labels } from "@/lib/zone-copy";
import { getProperties } from "@/lib/server";
import { SITE_URL } from "@/lib/seo";

type Props = {params: Promise<{slug:string}>};
async function data({params}: Props) {
  const {slug} = await params;
  const zone = zones.find(z=>z.slug===slug);
  if (!zone) notFound();
  const locale = await getLocale();
  return { zone, copy: labels[locale], intro: guide[zone.slug][locale] };
}
export async function generateMetadata(props: Props) {
  const {zone,copy,intro} = await data(props);
  return localizedMetadata({
    title: copy[0]+" "+zone.name+" | Procuracasa",
    description: intro
  }, SITE_URL+"/zonas/"+zone.slug);
}
export default async function Zone(props: Props) {
  const {zone,copy,intro} = await data(props);
  const homes = (await getProperties()).filter(p=>inZone(p,zone.slug));
  const message = copy[4]+" "+zone.name+".";
  return localizePage(<>
    <header className="header"><Brand/><a href="/#imoveis">Imóveis{" "}↗</a></header>
    <main>
      <section className="section detail area-guide">
        <p className="eyebrow">GRANDE PORTO · LITORAL</p>
        <h1>{copy[0]} <em>{zone.name}</em></h1>
        <p>{intro}</p>
        <a className="underlink" href="#contacto">{copy[2]} {zone.name}? ↗</a>
        <h2>{copy[1]}</h2>
        {homes.length ? <Catalogue properties={homes} compact/> : <p>{copy[3]}</p>}
      </section>
      <section id="contacto" className="section contact-section">
        <div><h2>{copy[2]} {zone.name}?</h2><DirectContacts message={message} subject={copy[0]+" "+zone.name}/></div>
        <Contact initialZone={zone.name}/>
      </section>
      <nav className="section area-links">{zones.filter(z=>z.slug!==zone.slug).map(z=>
        <a className="underlink" key={z.slug} href={"/zonas/"+z.slug}>{z.name} ↗</a>)}</nav>
    </main>
  </>);
}
