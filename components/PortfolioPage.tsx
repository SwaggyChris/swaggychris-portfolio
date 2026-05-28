"use client";

import {
  ArrowRight,
  ChevronDown,
  Crosshair,
  ExternalLink,
  Menu,
  MessageCircle,
  PlayCircle,
  Radio,
  ShieldCheck,
  Twitch,
  X,
  Youtube,
} from "lucide-react";
import { motion } from "framer-motion";
import { useState } from "react";
import { contributions, site } from "../data/site";
import { SocialDrawer } from "./SocialDrawer";
import { ThemeToggle } from "./ThemeToggle";
import { VideoHub } from "./VideoHub";

const reveal = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

export function PortfolioPage() {
  const [socialsOpen, setSocialsOpen] = useState(false);

  return (
    <div className="site">
      <header className="navbar">
        <a href="#" className="brand" aria-label="SwaggyChris home">
          <img src="/swaggychris-logo-small.webp" alt="" />
          <span>
            <strong>SwaggyChris</strong>
            <small>Creator Hub</small>
          </span>
        </a>

        <nav className="navLinks" aria-label="Main navigation">
          <a href="#about">About</a>
          <a href="#videos">Videos</a>
          <a href="#contributions">Contributions</a>
          <a href="#connect">Connect</a>
        </nav>

        <div className="navActions">
          <ThemeToggle />
          <button className="linkButton" type="button" onClick={() => setSocialsOpen(true)}>
            <Menu size={18} />
            Socials
          </button>
        </div>
      </header>

      <main>
        <motion.section
          className="hero"
          initial="hidden"
          animate="visible"
          transition={{ staggerChildren: 0.12 }}
        >
          <motion.div className="heroContent" variants={reveal}>
            <div className="livePill">
              <Radio size={13} />
              WTLO CONTENT CREATOR
            </div>
            <p className="heroKicker">{site.niche}</p>
            <h1>
              Survival stories
              <br />
              from <span>the Zone.</span>
            </h1>
            <p className="heroDescription">{site.description}</p>

            <div className="heroButtons">
              <a className="primaryButton" href="#videos">
                <PlayCircle size={19} />
                Watch Videos
              </a>
              <button className="secondaryButton" type="button" onClick={() => setSocialsOpen(true)}>
                View Socials
                <ArrowRight size={18} />
              </button>
            </div>

            <div className="socialBar" aria-label="Featured platforms">
              <a href={site.youtube} target="_blank" rel="noreferrer"><Youtube size={19} /> YouTube</a>
              <a href={site.x} target="_blank" rel="noreferrer"><X size={19} /> X</a>
              <a href={site.reddit} target="_blank" rel="noreferrer"><MessageCircle size={19} /> Reddit</a>
              <a href={site.twitchOfficial} target="_blank" rel="noreferrer"><Twitch size={19} /> Twitch</a>
            </div>
          </motion.div>

          <motion.div className="heroVisual" variants={reveal}>
            <div className="hazardLines" aria-hidden="true" />
            <div className="profileCard">
              <div className="profileBanner">
                <img
                  className="bannerLogo"
                  src="/swaggychris-logo.webp"
                  alt="SwaggyChris metallic gold jackal emblem"
                />
                <span>ZONE BROADCAST // ACTIVE</span>
              </div>
              <div className="profileIdentity">
                <img className="profileCrest" src="/swaggychris-logo-small.webp" alt="" />
                <div>
                  <h2>{site.name}</h2>
                  <p>{site.handle}</p>
                </div>
                <ShieldCheck size={22} className="verified" />
              </div>
              <div className="profileStats">
                <div><strong>WTLO</strong><span>Core Content</span></div>
                <div><strong>LIVE</strong><span>Streams</span></div>
                <div><strong>COMMUNITY</strong><span>Updates</span></div>
              </div>
            </div>
          </motion.div>

          <a className="scrollPrompt" href="#about">
            Scroll to explore <ChevronDown size={17} />
          </a>
        </motion.section>

        <section id="about" className="section about">
          <motion.div
            className="aboutText"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={reveal}
          >
            <span className="eyebrow">About the creator</span>
            <h2>A content hub built for the WTLO community.</h2>
            <p>
              SwaggyChris creates focused Will To Live Online content: live sessions, event coverage,
              game update discussions and PvP adventures. This portfolio brings the videos and community
              platforms together in one professional destination.
            </p>
          </motion.div>
          <div className="aboutCards">
            <article>
              <Crosshair />
              <h3>Gameplay & PvP</h3>
              <p>Survival runs, RU server encounters and live experiences.</p>
            </article>
            <article>
              <Radio />
              <h3>Live Coverage</h3>
              <p>Seasonal events, updates and creator-led community streams.</p>
            </article>
            <article>
              <MessageCircle />
              <h3>Community</h3>
              <p>Discussions, posts and WTLO-focused updates across platforms.</p>
            </article>
          </div>
        </section>

        <VideoHub />

        <section id="contributions" className="section contributions">
          <div className="sectionHeading">
            <div>
              <span className="eyebrow">Projects & contributions</span>
              <h2>Community work</h2>
            </div>
          </div>
          <div className="contributionGrid">
            {contributions.map((project) => (
              <article key={project.title} className="contributionCard">
                <div className="contributionTop">
                  <span>{project.number}</span>
                  <small>{project.type}</small>
                </div>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <a href={project.href} target="_blank" rel="noreferrer">
                  {project.action} <ExternalLink size={15} />
                </a>
              </article>
            ))}
          </div>
        </section>

        <section id="connect" className="section connect">
          <div>
            <span className="eyebrow">Follow the journey</span>
            <h2>Join the community.</h2>
            <p>Keep up with streams, new content, game updates and discussions from the Zone.</p>
          </div>
          <div className="connectButtons">
            <a className="primaryButton" href={site.youtube} target="_blank" rel="noreferrer">
              <Youtube size={18} /> Subscribe on YouTube
            </a>
            <a className="secondaryButton" href={site.reddit} target="_blank" rel="noreferrer">
              Visit Reddit
            </a>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="brand">
          <img src="/swaggychris-logo-small.webp" alt="" />
          <span>
            <strong>SwaggyChris</strong>
            <small>WTLO Content Creator</small>
          </span>
        </div>
        <p>© {new Date().getFullYear()} SwaggyChris. Built for the community.</p>
      </footer>

      <SocialDrawer open={socialsOpen} onClose={() => setSocialsOpen(false)} />
    </div>
  );
}
