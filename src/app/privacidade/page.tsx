import { getLocale, localizePage, localizedMetadata } from "@/lib/i18n/server";
import Brand from "@/components/Brand";
export default async function Privacy() {
    const locale = await getLocale();
    return localizePage((<>
      <header className="header">
        <Brand />
        <a href="/">Voltar ao início</a>
      </header>
      <main className="section legal">
        <p className="eyebrow">PROCURACASA</p>
        <h1>Privacidade</h1>
        <h2>Os dados do seu pedido</h2>
        <p>
          O formulário recolhe o nome, email, telefone opcional, preferências de
          localização, orçamento, tipologia, prazo de compra e a mensagem que
          decidir partilhar. Não envie documentos de identificação, dados
          bancários ou outros documentos pessoais neste formulário.
        </p>
        <h2>Para que são utilizados</h2>
        <p>
          Os dados destinam-se a responder ao seu pedido e a acompanhar a
          procura de imóvel através da Procuracasa. O consentimento é solicitado
          no formulário. Este consentimento não corresponde a uma subscrição de
          publicidade ou newsletter.
        </p>
        <h2>Envio e armazenamento</h2>
        <p>
          O pedido é transmitido através do serviço Formspree, utilizado para a
          receção de contactos. O site está alojado na Netlify. A carteira de
          imóveis e respetivas fotografias é armazenada no Supabase quando este
          serviço está configurado. O formulário não guarda os seus dados na
          base de dados de imóveis.
        </p>
        <p>{{
          pt:"No Supabase guardamos totais diários por página de aberturas, cliques de contacto, partilhas, cópias de links e formulários aceites. Estes contadores não usam cookies nem guardam IP, identificadores de visitantes ou dados do formulário.",
          en:"We store daily page totals for opens, contact clicks, shares, link copies and accepted forms in Supabase. These counters use no cookies and store no IP addresses, visitor IDs or form data.",
          fr:"Supabase conserve par page les totaux quotidiens des ouvertures, clics de contact, partages, copies de liens et formulaires acceptés. Ces compteurs fonctionnent sans cookies et ne stockent ni IP, ni identifiants des visiteurs, ni données des formulaires.",
          es:"En Supabase guardamos totales diarios por página de aperturas, clics de contacto, enlaces compartidos o copiados y formularios aceptados. Estos contadores no usan cookies ni guardan IP, identificadores ni datos del formulario.",
          de:"Supabase speichert pro Seite Tageswerte für Aufrufe, Kontaktklicks, geteilte und kopierte Links sowie angenommene Formulare. Die Zähler verwenden keine Cookies und speichern weder IP-Adressen noch Besucherkennungen oder Formulardaten."
        }[locale]}</p>
        <h2>Calculadoras e checklists</h2>
        <p>
          Os valores introduzidos nas calculadoras são processados no navegador
          e não são enviados por essas ferramentas. As marcações das checklists
          são guardadas no armazenamento local do navegador, sem registo de
          conta; pode apagá-las com o botão de limpar ou nas definições do
          navegador. Os valores e marcações não são incluídos automaticamente no
          formulário de contacto.
        </p>
        <h2>Procura através de parceiros</h2>
        <p>
          Podemos procurar opções através de entidades de mediação imobiliária
          parceiras. A necessidade de transmitir os seus dados de contacto a um
          parceiro deve ser esclarecida consigo antes dessa transmissão.
        </p>
        <h2>Os seus direitos</h2>
        <p>
          Pode pedir acesso, correção ou eliminação dos dados que enviou e
          retirar o consentimento, sem afetar o tratamento anterior à retirada.
          Pode contactar-nos por email em{" "}
          <a href="mailto:procuracasa@procuracasa.pt">
            procuracasa@procuracasa.pt
          </a>{" "}
          ou através das páginas oficiais{" "}
          <a href="https://www.instagram.com/procuracasa.pt/">
            Instagram Procuracasa
          </a>{" "}
          ou{" "}
          <a href="https://www.facebook.com/profile.php?id=61594045382307">
            Facebook Procuracasa
          </a>
          . Pode também apresentar reclamação à CNPD.
        </p>
        <h2>Informação a completar antes do lançamento</h2>
        <p>
          A identificação completa do responsável pelo tratamento, o prazo de
          conservação e as condições aplicáveis aos prestadores devem ser
          confirmados pela equipa antes da publicação desta versão.
        </p>
      </main>
    </>));
}

export async function generateMetadata() { return localizedMetadata({ title: "Política de privacidade | Procuracasa" }, "https://www.procuracasa.pt/privacidade"); }
