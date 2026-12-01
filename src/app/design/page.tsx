import type { CSSProperties, ReactNode } from "react";
import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { SectionLabel } from "@/components/SectionLabel";
import { colourRoles, colourways, principles } from "@/content/design";
import { pageMetadata } from "@/lib/metadata";
import styles from "./page.module.css";

export const metadata: Metadata = pageMetadata({
  path: "/design",
  title: "App design",
  description: "Selvedge, the design language behind Brannen Hall’s apps and website. Cloth, fine edges and quiet accents, in Verdure, Ironwood and Prairie Skink.",
});

function DesignSection({ id, label, children }: { id: string; label: string; children: ReactNode }) {
  return (
    <section className={styles.section} aria-labelledby={id}>
      <SectionLabel as="h2" tone="muted" id={id}>{label}</SectionLabel>
      <div className={styles.sectionBody}>{children}</div>
    </section>
  );
}

function clothStyle(id: (typeof colourways)[number]["id"]): CSSProperties {
  const values = Object.fromEntries(colourRoles.map((role) => [role.name, role[id][1]]));
  return { "--cloth": values["Emblem cloth"], "--subject": values.Subject, "--hardware": values.Hardware } as CSSProperties;
}

function SwatchBook() {
  const sampleRoles = colourRoles.filter(({ name }) => ["Ground", "Emblem cloth", "Subject", "Hardware", "Lining", "On state"].includes(name));

  return (
    <div className={styles.swatchBook}>
      {colourways.map(({ id, name, description, finish }) => {
        return (
          <figure className={styles.swatchCard} key={id}>
            <div
              className={`${styles.cloth} ${styles[id]}`}
              style={clothStyle(id)}
              role="img"
              aria-label={`Hophornbeam leaf emblem in ${name}`}
            >
              <span className={styles.badge}><span className={styles.leaf} /></span>
            </div>
            <figcaption className={styles.caption}>
              <h3>{name}</h3>
              <p className={styles.smallLabel}>{description}</p>
              <div className={styles.chips} aria-hidden="true">
                {sampleRoles.map((role) => <span key={role.name} style={{ background: role[id][1] }} />)}
              </div>
              <p>{finish}</p>
            </figcaption>
          </figure>
        );
      })}
    </div>
  );
}

export default function DesignPage() {
  return (
    <PageShell current="/design" footer={["Brannen Hall"]}>
      <section className={styles.intro} aria-labelledby="language">
        <div className={styles.introCopy}>
          <SectionLabel tone="muted">00 / The language</SectionLabel>
          <h1 id="language" className={styles.title}>Selvedge</h1>
          <p className={styles.lead}>Cloth, fine edges and hardware.</p>
        </div>
        <dl className={styles.principles}>
          {principles.map(([name, detail]) => (
            <div key={name}><dt>{name}</dt><dd>{detail}</dd></div>
          ))}
        </dl>
      </section>

      <DesignSection id="material" label="01 / Material">
        <h3 className={styles.headline}>A finished edge.</h3>
        <p>Let pinstripe, twill or tapestry show lightly in cloth samples and emblems. Give working text a flat, quiet surface. A rounded badge with a hairline inset frames one subject, like piping around a panel.</p>
        <div className={styles.samples}>
          <figure><div className={`${styles.materialSample} ${styles.pinstripe}`} aria-hidden="true" /><figcaption>Pinstripe / Hairline inset</figcaption></figure>
          <figure><div className={`${styles.materialSample} ${styles.twill}`} aria-hidden="true" /><figcaption>Twill / Piped edge</figcaption></figure>
        </div>
      </DesignSection>

      <DesignSection id="accents" label="02 / Accents">
        <div className={styles.pair}>
          <div className={styles.hardwareDetail}><h3 className={styles.headline}>Hardware</h3><p>Gold, silver or pewter on a rule, an inset edge or an on-state indicator.</p></div>
          <div className={styles.liningDetail}><h3 className={styles.headline}>Lining</h3><p>A warm color marks links, focus, selection and emphasis. Keep both accents to small details and leave broad surfaces quiet.</p></div>
        </div>
      </DesignSection>

      <DesignSection id="type" label="03 / Type">
        <div className={styles.pair}>
          <div><p className={styles.wordmark}>Selvedge</p><p>Playfair Display for editorial headings and widely tracked capitals in wordmarks.</p></div>
          <div><p className={styles.typeLabel}>Notes on cloth</p><p>Inter for text and controls. Set small labels in widely tracked capitals and a muted tone. Native apps use the system font.</p></div>
        </div>
      </DesignSection>

      <DesignSection id="emblems" label="04 / Emblems">
        <h3 className={styles.headline}>One subject in a frame.</h3>
        <p>Draw subjects as woven or engraved forms. Favor vectors, clear silhouettes and two to four muted colors. Keep forms stylized and finely drawn.</p>
        <figure className={styles.lockup}>
          {/* eslint-disable-next-line @next/next/no-img-element -- outlined vector artwork */}
          <img src="/art/selvedge/ironwood-lockup-outlined.svg" alt="Ironwood household lockup with a silver hophornbeam leaf" width={760} height={256} />
          <figcaption>Ironwood / Outlined household lockup</figcaption>
        </figure>
        <p>Draw at 48 px, expand to 128, 256 and 512 px, and simplify at 16, 22 and 32 px. Use system symbolic icons in toolbars.</p>
      </DesignSection>

      <DesignSection id="colourways" label="05 / Colorways">
        <h3 className={styles.headline}>The same emblem in three cloths.</h3>
        <SwatchBook />
        <table className={styles.roles}>
          <caption>Color roles</caption>
          <thead><tr><th scope="col">Role</th>{colourways.map(({ name }) => <th scope="col" key={name}>{name}</th>)}</tr></thead>
          <tbody>
            {colourRoles.map((role) => (
              <tr key={role.name}>
                <th scope="row">{role.name}<span className={styles.rolePurpose}>{role.purpose}</span></th>
                {colourways.map(({ id }) => {
                  const [name, hex] = role[id];
                  return <td key={id}><span className={styles.roleChip} style={{ background: hex }} />{name}<small>{hex}</small></td>;
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </DesignSection>

      <DesignSection id="native" label="06 / Native by default & accessibility">
        <h3 className={styles.headline}>The platform sets the expression.</h3>
        <p>Follow the platform’s window chrome, menus, shortcuts and light or dark appearance. On KDE, use Kirigami and Qt Quick Controls with system fonts and familiar actions. Attempt to integrate with the system as much as possible.</p>
        <p>Make keyboard access complete, keep focus rings visible and label unfamiliar icons.</p>
      </DesignSection>
    </PageShell>
  );
}
