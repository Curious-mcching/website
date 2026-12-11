import Image from "next/image";
import { Arrow } from "@/components/arrow";
import { ContactLink } from "@/components/contact-link";
import { ContactEntryLink } from "@/components/contact-entry-link";
import { ContactForm } from "@/components/contact-form";
import { contactLinkedIn } from "@/lib/contact";
import { ChallengerFilms } from "@/components/challenger-films";
import { challengerFilms, enterpriseFilms } from "@/lib/challenger-films";
import { HomeHeader } from "@/components/home-header";
import { LogoCarousel } from "@/components/logo-carousel";
import { LeadershipLearning } from "@/components/leadership-learning";
import { CareerImpact, LeadershipOptions } from "@/components/leadership-options";
import { ExperienceLensArt, MarketingGrowthLoop, PerspectiveArtwork } from "@/components/experience-perspectives";
import { PublishedLibrary } from "@/components/published-library";
import { PageMotion } from "@/components/page-motion";
import { SiteFooter, SiteHeader } from "@/components/site-shell";
import { offerings } from "@/lib/portfolio";
import { pillars } from "@/lib/thought-leadership";
import { homeDescription, homeJsonLd, homeTitle, pageMetadata, serializeJsonLd } from "@/lib/seo";

export const metadata = pageMetadata(homeTitle, homeDescription, "/");

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(homeJsonLd(contactLinkedIn)) }} />
      <HomeHeader><SiteHeader anchorId={null} /></HomeHeader>
      <main id="main" tabIndex={-1} className="editorial-home">
        <PageMotion />
        <section id="top" tabIndex={-1} className="hero" aria-labelledby="hero-title">
          <div className="hero-inner wrap">
          <header className="hero-copy">
            <p className="hero-positioning"><strong>Senior marketing leadership</strong><span>for growth and transformation.</span></p>
            <h1 id="hero-title">Curious by nature.<br /><em>A challenger <span className="hero-heading-phrase">at heart.</span></em></h1>
          </header>
          <div className="hero-body">
            <div className="hero-description">
              <p>I build stronger brands, unlock growth and lead teams through change.</p>
              <p>Across 20+ years in agency and senior marketing leadership at RBC and HSBC Canada, I’ve paired challenger thinking with commercial discipline to turn ambition into measurable results. I ask the hard questions, back promising ideas and bring people together—especially when familiar playbooks stop working.</p>
            <div className="hero-actions">
              <a className="button button-dark" href="#experience">See leadership in action <Arrow /></a>
            </div>
            </div>
            <div className="hero-availability"><p className="small-label">MY NEXT CHAPTER</p><p><strong>Exploring my next full-time senior marketing leadership role.</strong><span>Also open to select fractional CMO and advisory engagements.</span></p></div>
          </div>
          <div className="hero-bottom"><span>Michelle Ching <span className="hero-signoff-dot" aria-hidden="true">·</span> Always curious</span><a href="#throughline">Discover the throughline <Arrow /></a></div>
          </div>
          <div className="hero-art" aria-hidden="true">
            <Image src="/images/layered-possibilities-hero.png" alt="Overlapping translucent shapes in lavender and green on a deep purple background" fill sizes="100vw" preload />
          </div>
        </section>

        <CareerImpact />

        <section id="throughline" tabIndex={-1} className="intro-section wrap" aria-labelledby="intro-title">
          <p className="eyebrow section-label">THE THROUGHLINE</p>
          <h2 id="intro-title" className="intro-heading">Bold thinking.<br /><em>Grounded in experience.</em></h2>
          <div className="intro-grid" data-reveal>
            <figure className="curiosity-panel">
              <Image className="intro-portrait" src="/images/michelle-ching-2025.jpg" alt="Michelle Ching" width={584} height={438} loading="lazy" sizes="(max-width: 760px) calc(100vw - 40px), (max-width: 1400px) 48vw, 620px" />
              <figcaption className="curiosity-copy">
                <h3>Curiosity is a <em>strategy.</em></h3>
              </figcaption>
            </figure>
            <div className="intro-copy">
              <p className="large-copy">The most interesting possibilities often start with a question: <em>Is there another way?</em></p>
              <p>Across 20+ years in executive marketing and agency leadership, I&apos;ve learned what it takes to challenge industry giants - and what it takes to drive reinvention from within one.</p>
              <p>I&apos;ve built brands, unlocked growth, transformed marketing capabilities and led teams through complexity. Along the way, I&apos;ve learned that bold thinking creates possibilities, but commercial discipline and human leadership turn them into meaningful results.</p>
              <p>This is where I share what I&apos;ve learned, explore what comes next and connect with people who believe there may be a better way.</p>
              <a className="text-link throughline-link" href="#expertise">See where we could make a difference <Arrow /></a>
            </div>
          </div>
          <section id="agency-experience" tabIndex={-1} className="experience-overview" aria-labelledby="agency-experience-title">
            <div className="experience-overview-intro">
            <div className="experience-overview-copy">
              <div className="experience-tenure-line"><p className="experience-tenure">20+ years of experience.</p><span className="experience-impact">Real-world impact</span></div>
              <h3 id="agency-experience-title">Many perspectives.<br /><em>One throughline.</em></h3>
              <p>I bring the creative ambition of agency leadership and the experience of turning strategy into action within complex organizations. Across industries, disciplines and markets, <span className="experience-phrase">that combination</span> helps me see a challenge from different <span className="experience-phrase">angles, connect</span> customer needs with commercial priorities <span className="experience-phrase">and bring</span> teams together around a way forward.</p>
            </div>
              <PerspectiveArtwork />
            </div>
            <section className="experience-organizations" aria-labelledby="experience-organizations-title">
            <div className="experience-evidence">
              <h4 id="experience-organizations-title" className="experience-lens-title experience-organizations-heading">Agency + Brand Leadership</h4>
              <div className="experience-employers">
                <h5 className="experience-group-label">Where I&apos;ve built and led</h5>
                <LogoCarousel />
              </div>
              <div className="agency-brands">
                <h5 id="agency-brands-label" className="experience-group-label">Selected brands I&apos;ve worked on through agency roles</h5>
                <ul className="agency-brand-grid" aria-labelledby="agency-brands-label">
                  {["IBM", "BMW", "Kraft Foods", "Rogers", "Canada Post", "Purolator", "OLG", "SickKids Foundation"].map((brand) => <li key={brand}>{brand}</li>)}
                </ul>
              </div>
            </div>
            </section>
            <div className="experience-lenses">
              <section aria-labelledby="experience-industries-title">
                <ExperienceLensArt kind="industries" />
                <h4 id="experience-industries-title" className="experience-lens-title">Across Industries</h4>
                <p className="experience-perspective-copy">Working across industries has taught me to challenge category habits and start with what customers value. I draw on different business models, competitive pressures and customer needs to find a clear position, identify growth opportunities and bring a fresh perspective to familiar challenges.</p>
                <ul className="experience-ribbon" aria-label="Industries I have worked across">
                  {["Financial Services", "Automotive", "Technology", "Lottery & Gaming", "Consumer Packaged Goods", "Non-Profit", "Telecommunications", "Logistics"].map((industry) => <li key={industry}>{industry}</li>)}
                </ul>
              </section>
              <section aria-labelledby="experience-disciplines-title">
                <ExperienceLensArt kind="disciplines" />
                <h4 id="experience-disciplines-title" className="experience-lens-title">Full-funnel marketing leadership</h4>
                <p className="experience-perspective-copy">I connect brand building, customer acquisition and retention into one integrated approach—helping organizations decide where to focus and bringing teams and channels together around that direction.</p>
                  <ul className="experience-ribbon marketing-capabilities" aria-label="Marketing leadership capabilities">
                    <li>Research &amp; insights</li>
                    <li>Integrated go-to-market</li>
                    <li>CRM &amp; lifecycle</li>
                    <li>Measurement &amp; experimentation</li>
                  </ul>
              </section>
              <section aria-labelledby="experience-markets-title">
                <ExperienceLensArt kind="global" />
                <h4 id="experience-markets-title" className="experience-lens-title">Local + Global Perspectives</h4>
                <p className="experience-perspective-copy">Working with teams across markets has taught me to connect global ambition with local customer needs. I bring different cultural and commercial perspectives together, build alignment around shared priorities and adapt ideas so they are relevant to the people and markets they serve.</p>
                <ul className="experience-ribbon" aria-label="Markets and regions of collaboration">
                  {["Canada", "United States", "United Kingdom", "Europe", "Asia"].map((market) => <li key={market}>{market}</li>)}
                </ul>
              </section>
            </div>
            <section id="marketing-loop" tabIndex={-1} className="marketing-loop-section" aria-labelledby="marketing-loop-title">
              <div className="marketing-loop-heading">
                <h4 id="marketing-loop-title">Be found by AI.<br /><em>Be chosen by people.</em></h4>
                <p>I connect discoverability across search, social and AI with customer insight, breakthrough creativity and innovation—helping brands get found, earn preference and grow. I bring a track record of award-winning work and commercial results.</p>
              </div>
              <MarketingGrowthLoop />
            </section>
          </section>
        </section>

        <section id="expertise" tabIndex={-1} className="expertise-section wrap" aria-labelledby="expertise-title">
          <div className="section-heading stacked-intro" data-reveal>
            <div>
              <p className="eyebrow section-label">STRATEGY. GROWTH. TRANSFORMATION.</p><h2 id="expertise-title">The leadership<br /><em>I bring.</em></h2><p className="section-intro-copy">I connect customer insight, brand and growth strategy with commercial discipline and human leadership—bringing teams together to turn direction into results.</p>
              <ContactEntryLink className="button section-invitation" conversation="executive">Discuss a leadership opportunity <Arrow /></ContactEntryLink>
            </div>
            <div className="collaboration-intro-art" aria-hidden="true">
              <Image src="/images/collaboration-editorial-dawn.png" alt="Sunrise over mist-covered hills" fill loading="lazy" sizes="(max-width: 760px) 100vw, 42vw" />
            </div>
          </div>
          <div className="collaboration-grid">
            {offerings.map((offering) => (
              <article className="collaboration-card" key={offering.number}>
                <div className="collaboration-card-top"><p className="small-label">{offering.title}</p><span className="collaboration-number" aria-hidden="true">{offering.number}</span></div>
                <h3>{offering.intro}</h3>
                <p className="collaboration-description">{offering.description}</p>
                <ul className="collaboration-outcomes" aria-label="Leadership capabilities">{offering.outcomes.split(" · ").map((outcome) => <li key={outcome}>{outcome}</li>)}</ul>
                <a className="collaboration-link" aria-label={`See leadership in action: ${offering.title.toLowerCase()}`} href="#experience">See leadership in action <span><Arrow diagonal /></span></a>
              </article>
            ))}
          </div>
          <LeadershipOptions />
        </section>

        <section id="experience" tabIndex={-1} className="work-section" aria-labelledby="work-title">
          <div className="wrap">
            <div className="leadership-positioning">
              <p className="leadership-positioning-title">Breakthrough creativity. <em>Commercial discipline.</em></p>
              <p>I lead teams and agency partners to turn customer insight into distinctive, award-winning work—with a track record of commercial results.</p>
            </div>
            <header className="section-heading leadership-intro" data-reveal>
              <div><p className="eyebrow section-label">LEADERSHIP IN ACTION</p><h2 id="work-title">Different challenges. One challenger mindset.</h2><div className="leadership-copy"><p>From challenging industry giants to driving reinvention within established organizations, my career has taken me across both sides of the challenger equation. My perspective has been shaped by both agency and executive leadership—across categories, business models and very different customer needs.</p><p>Different environments. Different complexities. But one consistent belief: meaningful progress begins when we question the conventional, see possibilities others might miss, and bring people together to make them happen.</p><p>Here are four experiences that have shaped how I think, lead and create change.</p></div><a className="button section-invitation" href="#challenger">Explore my thinking <Arrow /></a></div>
              <div className="leadership-intro-art" aria-hidden="true"><div className="leadership-art-bleed"><Image src="/images/leadership-perspectives.png" alt="Layered lavender and green shapes surrounding a light-filled centre" fill loading="lazy" sizes="(max-width: 760px) 100vw, (max-width: 1280px) 50vw, calc((100vw - 1280px) / 2 + 600px)" /></div></div>
            </header>
            <div className="leadership-stories">
              <details className="leadership-story" name="leadership-stories">
                <summary className="leadership-summary">
                  <h3 id="leadership-story-01">
                  <span className="leadership-number" aria-hidden="true">01</span>
                  <span className="leadership-story-heading">
                    <span className="small-label">CHALLENGER STRATEGY</span>
                    <span className="leadership-story-title">Competing with giants. Without playing their game.</span>
                  </span>
                  <span className="leadership-toggle" aria-hidden="true"><span className="leadership-toggle-label">Explore story</span><span className="leadership-toggle-icon" /></span>
                  </h3>
                </summary>
                  <div className="leadership-story-copy">
                    <p><strong>When you can&apos;t outspend the competition, you have to find ways to outthink it.</strong></p>
                    <dl className="leadership-contribution" aria-label="Challenger strategy contribution">
                      <div><dt>My role</dt><dd>Led integrated marketing strategy for the featured HSBC Canada campaigns, working with agency partners to bring it to life.</dd></div>
                      <div><dt>Strategic focus</dt><dd>Find meaningful reasons for customers to choose a challenger brand in a market dominated by larger players.</dd></div>
                    </dl>
                    <ChallengerFilms id="challenger-films" eyebrow="STRATEGY IN ACTION" title="Challenger strategy. Brought to life." intro="I connect the business challenge, customer insight and a clear reason to choose the brand—then work with agency partners to bring the strategy to market in unexpected ways." films={challengerFilms} />
                    <p>The challenge wasn&apos;t simply to do more with less. It was to find a different way to win.</p>
                    <p>That meant questioning category conventions, getting closer to what customers truly valued, and building differentiated brand and growth strategies that made every investment work harder.</p>
                    <p>Rather than following the category playbook, we focused on creating meaningful reasons for customers to choose us—bringing together customer insight, bold creativity and commercial discipline.</p>
                    <p><strong>What it taught me:</strong> Constraints can be powerful catalysts for ingenuity. Challenger thinking isn&apos;t about being different for the sake of it. It&apos;s about finding an advantage others have overlooked.</p>
                    <p><em>Strategic differentiation · Customer-led growth · Commercial discipline · Creative courage</em></p>
                  </div>
              </details>
              <details className="leadership-story" name="leadership-stories">
                <summary className="leadership-summary">
                  <h3 id="leadership-story-02">
                  <span className="leadership-number" aria-hidden="true">02</span>
                  <span className="leadership-story-heading">
                    <span className="small-label">ENTERPRISE REINVENTION</span>
                    <span className="leadership-story-title">Challenging the playbook from within.</span>
                  </span>
                  <span className="leadership-toggle" aria-hidden="true"><span className="leadership-toggle-label">Explore story</span><span className="leadership-toggle-icon" /></span>
                  </h3>
                </summary>
                  <div className="leadership-story-copy">
                    <p><strong>Sometimes the hardest organization to challenge is your own.</strong></p>
                    <dl className="leadership-contribution" aria-label="Enterprise reinvention contribution">
                      <div><dt>My role</dt><dd>Led growth and marketing initiatives within RBC, connecting customer insight, creative ambition and commercial priorities.</dd></div>
                      <div><dt>Work in practice</dt><dd>The Crochet campaign brought RBC&apos;s Apple partnership into a story about everyday money decisions and creative possibility.</dd></div>
                    </dl>
                    <ChallengerFilms id="enterprise-films" eyebrow="STRATEGY IN ACTION" title="Enterprise strategy. Brought to life." intro="How I connected a commercial opportunity, customer insight and RBC’s Apple partnership to shape a more meaningful reason to choose the brand." films={enterpriseFilms} />
                    <p>In a large, established organization, the challenge isn&apos;t a lack of resources or ambition. It&apos;s navigating complexity, established ways of working and the competing priorities that come with scale.</p>
                    <p>One expression of that mindset was RBC&apos;s &ldquo;Crochet&rdquo; campaign, developed with Battery and connected to RBC&apos;s partnership with Apple. I helped bring together customer insight, creative ambition and a commercial opportunity to tell a different kind of banking story.</p>
                    <p>The starting point was a human insight: money decisions happen in everyday life, including the hobbies and passions people want to make room for. We looked beyond major financial milestones to explore how budgeting could enable creativity and personal expression.</p>
                    <p>The film brought that idea to life through a young artist whose crochet transforms the world around her. The Apple iPad offer connected the story to a tool for creating—giving the partnership a role within the idea itself.</p>
                    <p>For me, challenging the playbook from within meant connecting the brand, the partnership and the commercial objective around something people could care about. It required alignment across teams and creative partners, with the confidence to make space for a more imaginative approach.</p>
                    <p><strong>What it taught me:</strong> Challenger thinking isn&apos;t reserved for challenger brands. Within an established organization, a fresh perspective and the right partnerships can open up new ways to connect with people.</p>
                    <p><em>Enterprise reinvention · Strategic partnerships · Creative courage · Cross-functional leadership</em></p>
                  </div>
              </details>
              <details className="leadership-story" name="leadership-stories">
                <summary className="leadership-summary">
                  <h3 id="leadership-story-03">
                  <span className="leadership-number" aria-hidden="true">03</span>
                  <span className="leadership-story-heading">
                    <span className="small-label">Customer Growth &amp; Retention</span>
                    <span className="leadership-story-title">Growth doesn’t stop at acquisition.</span>
                  </span>
                  <span className="leadership-toggle" aria-hidden="true"><span className="leadership-toggle-label">Explore story</span><span className="leadership-toggle-icon" /></span>
                  </h3>
                </summary>
                  <div className="leadership-story-copy">
                    <p><strong>The first conversion is the beginning of the relationship.</strong></p>
                    <dl className="leadership-contribution" aria-label="Customer growth and retention contribution">
                      <div><dt>The challenge</dt><dd>Move beyond standardized, campaign-led communications toward timely, relevant customer experiences.</dd></div>
                      <div><dt>My contribution</dt><dd>I helped modernize customer onboarding and engagement within a large financial institution, bringing customer insight, data, technology and cross-functional teams together.</dd></div>
                    </dl>
                    <section className="customer-growth-lifecycle" aria-labelledby="customer-growth-lifecycle-title">
                      <span className="small-label">MY LIFECYCLE LENS</span>
                      <h4 id="customer-growth-lifecycle-title">Give people a reason <em>to stay.</em></h4>
                      <ul className="customer-growth-stages" aria-label="Connected customer lifecycle priorities">
                        <li><span className="customer-growth-marker" aria-hidden="true">01</span><h5>Onboard</h5><p>Make the start feel relevant.</p></li>
                        <li><span className="customer-growth-marker" aria-hidden="true">02</span><h5>Engage</h5><p>Connect each interaction to customer needs.</p></li>
                        <li><span className="customer-growth-marker" aria-hidden="true">03</span><h5>Retain &amp; reconnect</h5><p>Bring retention, reactivation and winback into the plan.</p></li>
                      </ul>
                    </section>
                    <div className="customer-growth-example"><span className="small-label">BEYOND BANKING</span><p>My agency experience includes holistic CRM strategy and customer experience for Purolator, spanning the customer lifecycle through to winback.</p></div>
                    <p><strong>What it taught me:</strong> Start with what customers value, then connect the people, communications and capabilities needed to support the relationship over time.</p>
                    <p><em>Customer onboarding · Lifecycle &amp; CRM · Retention &amp; winback · Cross-functional leadership</em></p>
                  </div>
              </details>
              <details className="leadership-story" name="leadership-stories">
                <summary className="leadership-summary">
                  <h3 id="leadership-story-04">
                  <span className="leadership-number" aria-hidden="true">04</span>
                  <span className="leadership-story-heading">
                    <span className="small-label">HUMAN LEADERSHIP</span>
                    <span className="leadership-story-title">Building teams ready for what’s next.</span>
                  </span>
                  <span className="leadership-toggle" aria-hidden="true"><span className="leadership-toggle-label">Explore story</span><span className="leadership-toggle-icon" /></span>
                  </h3>
                </summary>
                  <div className="leadership-story-copy">
                    <p><strong>Ambitious strategies don&apos;t transform organizations. People do.</strong></p>
                    <p>Change succeeds when people can see a way forward and have a role in shaping it. My leadership approach is informed by design thinking, change management, agile coaching, strategy and innovation, and strategic foresight. I bring these perspectives together to help teams question familiar approaches, build shared ownership and develop the confidence to move forward.</p>
                    <dl className="leadership-contribution" aria-label="Human leadership contribution">
                      <div><dt>My role</dt><dd>Agile change champion in one of three markets leading a global shift to agile ways of working.</dd></div>
                      <div><dt>What I changed</dt><dd>Adapted agile practices for marketing, visualized work in monday.com and established shared ownership with product owners and Scrum Masters.</dd></div>
                      <div><dt>The outcome</dt><dd>Greater transparency and stronger visibility of the team&apos;s work.</dd></div>
                    </dl>
                    <p>I&apos;ve built and led teams through growth, organizational change, leadership transitions and the uncertainty of a major acquisition.</p>
                    <p>Leading through these experiences has reinforced my belief that high performance and human leadership support one another. Leadership means creating the conditions for people to discover better answers together.</p>
                    <LeadershipLearning />
                    <p><strong>What it taught me:</strong> The true measure of leadership isn&apos;t just what a team accomplishes while you&apos;re leading it. It&apos;s the confidence, capability and courage people carry forward.</p>
                    <p><em>Organizational leadership · Culture &amp; transformation · Talent development · Leading through change</em></p>
                  </div>
              </details>
            </div>
            <ContactEntryLink className="text-link leadership-contact">Let’s explore how we could work together <Arrow /></ContactEntryLink>
          </div>
        </section>

        <section id="challenger" tabIndex={-1} className="challenger-section" aria-labelledby="challenger-title">
          <div className="wrap">
            <div className="challenger-topline"><p className="eyebrow section-label">THOUGHT LEADERSHIP / AN EVOLVING EXPLORATION</p><span className="project-tag">THREE PILLARS. ROOM TO STRETCH.</span></div>
            <header className="challenger-intro" data-reveal><h2 id="challenger-title">Questions I’m exploring.<br /><em>Thinking that keeps growing.</em></h2><div className="challenger-context"><p className="large-copy">For the thinkers. The dreamers. The leaders.</p><p>Three connected threads for my points of view, ideas, and perspectives. Grounded in experience, open to new possibilities.</p><p>Some thoughts will become papers. Others will start as a question, an observation, or a conversation. This is a space to stretch my thinking—and invite you into it.</p><a href="#perspectives" className="text-link">Explore the writing space <Arrow /></a></div></header>
            <div className="thought-pillars">
              {pillars.map((pillar) => (
                <article className="thought-pillar" key={pillar.id}>
                  <div className={`pillar-art pillar-art-${pillar.id}`} aria-hidden="true"><i /><i /><i /></div>
                  <div><p className="small-label">{pillar.lens}</p><h3>{pillar.title}</h3><p className="pillar-question">{pillar.question}</p><p className="pillar-description">{pillar.description}</p></div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="perspectives" tabIndex={-1} className="perspectives-section" aria-labelledby="perspectives-title">
          <div className="wrap">
          <header className="section-heading stacked-intro" data-reveal><div><p className="eyebrow section-label">POVS, IDEAS & PERSPECTIVES</p><h2 id="perspectives-title">The thinking <em>in progress.</em></h2><p className="section-intro-copy">Questions, observations and papers across three connected themes.</p></div></header>
          <PublishedLibrary />
          </div>
        </section>

        <section id="connect" tabIndex={-1} className="connect-section" aria-labelledby="connect-title">
          <div className="connect-inner wrap" data-reveal><div className="contact-introduction"><p className="eyebrow section-label">LET’S CONNECT</p><h2 id="connect-title">What could we<br /><em>build together?</em></h2><p>Have an opportunity, a challenge, or an idea worth exploring? I’d love to hear what you have in mind.</p><div className="contact-alternatives"><a href={contactLinkedIn} target="_blank" rel="noopener noreferrer" className="connect-email">Prefer LinkedIn? Connect with me there.<span className="sr-only"> (opens in a new tab)</span><Arrow diagonal /></a><ContactLink className="connect-email">Email me directly <Arrow diagonal /></ContactLink></div></div>
          <ContactForm /></div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
