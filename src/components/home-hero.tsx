import Image from "next/image";
import { Arrow } from "./arrow";
import { ContactEntryLink } from "./contact-entry-link";

const portraits = {
  current: { src: "/images/michelle-ching-cutout.png", width: 1448, height: 1086 },
  professional: { src: "/images/michelle-hero-professional-cutout.png", width: 1122, height: 1402 },
  casual: { src: "/images/michelle-hero-casual-cutout.png", width: 1275, height: 1234 },
};

export function HomeHero({ portrait = "current", preview = false }: { portrait?: keyof typeof portraits; preview?: boolean }) {
  const image = portraits[portrait];
  const home = preview ? "/" : "";
  return (
    <section id="top" tabIndex={-1} className="hero" aria-labelledby="hero-title">
      <div className="hero-inner wrap">
        <div className="hero-main">
          <header className="hero-copy">
            <p className="hero-positioning"><strong>I’m Michelle Ching.</strong><span>Senior marketing leadership for growth and transformation.</span></p>
            <h1 id="hero-title"><span>I build stronger brands,</span>{" "}<span>unlock growth and lead</span>{" "}<em>teams through change.</em></h1>
          </header>
          <figure className="hero-profile" data-portrait={portrait}>
            <Image className="hero-portrait" src={image.src} alt="Michelle Ching" width={image.width} height={image.height} sizes="(max-width: 760px) 270px, (max-width: 1050px) 32vw, 350px" preload />
          </figure>
          <div className="hero-body">
            <div className="hero-description">
              <p>When growth stalls or the familiar playbook stops working, I help organizations find a clearer direction—and bring people together to make it happen.</p>
            </div>
            <div className="hero-actions">
              <a className="button button-dark" href={`${home}#experience`}>See leadership in action <Arrow /></a>
              <ContactEntryLink className="text-link" conversation="executive">Discuss a leadership opportunity <Arrow /></ContactEntryLink>
            </div>
          </div>
        </div>
        <div className="hero-bottom">
          <p className="hero-credentials">20+ years across agency and senior marketing leadership at RBC and HSBC Canada.</p>
          <p className="hero-availability"><strong>Exploring my next full-time senior marketing leadership role.</strong><span>Also open to select fractional CMO and advisory engagements.</span></p>
          <span className="hero-signature">Curious by nature. <em>A challenger at heart.</em></span>
          <a href={`${home}#throughline`}>Discover the throughline <Arrow /></a>
        </div>
      </div>
      <div className="hero-art" aria-hidden="true">
        <Image src="/images/layered-possibilities-hero.png" alt="" fill sizes="100vw" loading="eager" fetchPriority="low" />
      </div>
    </section>
  );
}
