"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ExternalLink, MapPin, MessageCircle, Twitch, X, Youtube } from "lucide-react";
import { site, socials } from "../data/site";

type Props = { open: boolean; onClose: () => void };

const icons = {
  youtube: Youtube,
  x: X,
  reddit: MessageCircle,
  twitch: Twitch,
};

export function SocialDrawer({ open, onClose }: Props) {
  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            className="drawerBackdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.aside
            className="socialDrawer"
            initial={{ x: 430, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: 430, opacity: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 32 }}
          >
            <div className="drawerHeader">
              <div>
                <span className="eyebrow">Connect</span>
                <h2>{site.name}</h2>
              </div>
              <button onClick={onClose} aria-label="Close social links"><X size={20} /></button>
            </div>
            <p className="drawerCopy">
              Follow the creator journey, new releases and community updates across every platform.
            </p>
            <div className="socialLinks">
              {socials.map((social) => {
                const Icon = icons[social.platform];
                return (
                  <a className={`socialLink ${social.platform}`} key={social.label} href={social.href} target="_blank" rel="noreferrer">
                    <Icon size={21} />
                    <span><strong>{social.label}</strong><small>{social.handle}</small></span>
                    <ExternalLink size={15} />
                  </a>
                );
              })}
            </div>
            <div className="drawerInfo">
              <MapPin size={18} />
              <div><strong>{site.location}</strong><small>Personal creator portfolio</small></div>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
