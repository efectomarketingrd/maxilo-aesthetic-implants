import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import Image from "next/image";
import InView from "@/components/InView";
import { dictionaries } from "@/lib/content";
import { institutionLogos, type Locale } from "@/lib/site";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  const t = dictionaries[lang as Locale];
  const m = pageMeta({ lang: lang as Locale, path: "/instituciones", title: t.institutions.title, description: t.institutions.intro });
  // Sin instituciones confirmadas la página solo muestra "Pendiente": fuera de Google hasta tener contenido
  return t.institutions.items.length ? m : { ...m, robots: { index: false, follow: true } };
}

export default async function Institutions({ params }: { params: Promise<{ lang: string }> }) {
  const { lang: l } = await params;
  const lang = l as Locale;
  const t = dictionaries[lang];
  const k = t.institutions;
  return (
    <>
      <Header t={t} lang={lang} />
      <main>
        <PageHero t={t} lang={lang} eyebrow={k.eyebrow} title={k.title} crumb={t.nav.institutions} />
        <section className="h5-sec h5-sec--white">
          <div className="container">
            <p className="inst-intro">{k.intro}</p>
            <InView className="inst-grid" as="ul">
              {k.items.map((x, i) => {
                const logo = institutionLogos[x.s];
                return (
                  <li className="inst-card" key={x.s} style={{ "--i": i } as React.CSSProperties}>
                    <div className={`inst-card__logo ${logo ? "" : "inst-card__logo--text"}`}>
                      {logo ? <Image src={logo} alt={`${x.n} (${x.s})`} width={240} height={120} sizes="160px" /> : <span aria-hidden="true" className={x.s.length > 8 ? "is-long" : ""}>{x.s}</span>}
                    </div>
                    <div className="inst-card__body">
                      <p className="inst-card__tag">
                        {x.active ? k.activeMember : k.member} · {x.c}
                      </p>
                      <h2>{x.n}</h2>
                      <p className="inst-card__abbr">{x.s}</p>
                      <p>{x.d}</p>
                    </div>
                  </li>
                );
              })}
            </InView>
          </div>
        </section>
      </main>
      <Footer t={t} lang={lang} />
    </>
  );
}
