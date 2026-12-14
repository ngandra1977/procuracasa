"use client";
import { useEffect, useState } from "react";
import { Property,zones } from "@/lib/properties";

const columns = {view:"Aberturas",whatsapp:"WhatsApp",phone:"Telefone",share:"Partilhas",copy:"Cópias",form:"Formulários"};
type Row = {page:string;action:keyof typeof columns;total:number};
export default function Activity({items}:{items:Property[]}) {
  const [rows,setRows] = useState<Row[]>([]);
  const [status,setStatus] = useState("A carregar…");
  const [refresh,setRefresh] = useState(0);
  useEffect(()=>{
    const ctrl = new AbortController();
    fetch("/api/activity",{cache:"no-store",signal:ctrl.signal})
      .then(async r=>{
        if (!r.ok) throw new Error();
        setRows(await r.json());
        setStatus("");
      }).catch(()=>{if(!ctrl.signal.aborted) setStatus("Não foi possível obter as estatísticas.");});
    return ()=>ctrl.abort();
  },[refresh]);
  const names = new Map<string,string>([["home","Início"]]);
  items.filter(p=>p.status!=="rascunho").forEach(p=>names.set(p.id,p.title));
  zones.forEach(z=>names.set(z.slug,"Zona · "+z.name));
  names.set("other","Outras páginas");
  rows.forEach(r=>{if (!names.has(r.page)) names.set(r.page,"Imóvel retirado · "+r.page.slice(0,8));});
  const counts = (page?:string)=>Object.keys(columns).map(action=>
    <td key={action}>{rows.reduce((n,r)=>n+(r.action===action && (!page || r.page===page) ? Number(r.total) : 0),0)}</td>);
  return <details className="activity">
    <summary>Estatísticas · últimos 28 dias</summary>
    <p>Inclui hoje, à hora de Lisboa. As aberturas podem repetir-se. WhatsApp e telefone contam cliques. Só os formulários aceites pelo serviço de envio entram na última coluna.</p>
    <button type="button" className="text-button" onClick={()=>{setStatus("A carregar…");setRefresh(n=>n+1);}}>Atualizar ↻</button>
    {status ? <p role="status">{status}</p> :
      <div className="activity-scroll" tabIndex={0}><table>
        <thead><tr><th>Página</th>{Object.values(columns).map(c=><th key={c}>{c}</th>)}</tr></thead>
        <tbody>{Array.from(names,([id,name])=><tr key={id}><th scope="row">{name}</th>{counts(id)}</tr>)}</tbody>
        <tfoot><tr><th>Total</th>{counts()}</tr></tfoot>
      </table></div>}
  </details>;
}
