import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import { Link } from "wouter";
import { Mail, MapPin, Phone } from "lucide-react";
import { motion } from "framer-motion";
import { GoldParticles } from "@/components/brand/gold-particles";
import { Logo } from "@/components/brand/logo";
import {
  checkoutPath,
  companyName,
  contact,
  legalLinks,
  mainNav,
  orderCtaLabel,
  socialLinks,
  tagline,
} from "@/config/site";
import { fadeInUp, hoverSpring } from "@/lib/motion";

const linkClass = "text-white/70 hover:text-gold transition-colors block";

function FooterHeading({ children }: { children: ReactNode }) {
  return (
    <h2 className="font-display text-xl font-bold mb-8 inline-block text-gold-gradient">
      {children}
    </h2>
  );
}

function ContactItem({ icon: Icon, children }: { icon: LucideIcon; children: ReactNode }) {
  return (
    <li className="flex items-start group">
      <div className="p-2 bg-navy rounded-full mr-4 border border-gold/30 group-hover:border-gold transition-all duration-300">
        <Icon className="h-5 w-5 text-gold" />
      </div>
      <span className="text-white/70 group-hover:text-white/90 transition-colors self-center">
        {children}
      </span>
    </li>
  );
}

export default function Footer() {
  return (
    <footer className="bg-navy-dark text-white pt-24 pb-10 relative">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-gold/0 via-gold/40 to-gold/0" />
        <div className="absolute inset-0 opacity-10 bg-leather" />
        <GoldParticles count={8} travel={20} peakOpacity={0.3} verticalRange={[80, 95]} />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-16 mb-20">
          <motion.div {...fadeInUp()}>
            <div className="mb-8">
              <Logo textClassName="text-2xl" />
            </div>
            <p className="text-white/70 mb-8 leading-relaxed">{tagline}</p>
            <div className="flex space-x-5">
              {socialLinks.map(({ label, icon: Icon, href }) => (
                <motion.a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="text-gold hover:text-gold-dark transition-colors"
                  whileHover={{ scale: 1.2, transition: { duration: 0.2 } }}
                  whileTap={{ scale: 0.9 }}
                >
                  <Icon className="h-5 w-5" />
                </motion.a>
              ))}
            </div>
          </motion.div>

          <motion.nav aria-label="Na skróty" {...fadeInUp(0.1)}>
            <FooterHeading>Na skróty</FooterHeading>
            <ul className="space-y-4">
              <motion.li whileHover={{ x: 5 }} transition={hoverSpring}>
                <Link href="/" className={linkClass}>
                  Strona główna
                </Link>
              </motion.li>
              {mainNav.map((item) => (
                <motion.li key={item.href} whileHover={{ x: 5 }} transition={hoverSpring}>
                  <a href={item.href} className={linkClass}>
                    {item.label}
                  </a>
                </motion.li>
              ))}
              <motion.li whileHover={{ x: 5 }} transition={hoverSpring}>
                <Link href={checkoutPath} className={linkClass}>
                  {orderCtaLabel}
                </Link>
              </motion.li>
            </ul>
          </motion.nav>

          <motion.div {...fadeInUp(0.2)}>
            <FooterHeading>Kontakt</FooterHeading>
            <ul className="space-y-6">
              <ContactItem icon={MapPin}>
                {contact.addressLines.map((line, i) => (
                  <span key={line}>
                    {i > 0 && <br />}
                    {line}
                  </span>
                ))}
              </ContactItem>
              <ContactItem icon={Phone}>{contact.phone}</ContactItem>
              <ContactItem icon={Mail}>{contact.email}</ContactItem>
            </ul>
          </motion.div>
        </div>

        <motion.div
          className="border-t border-navy-light pt-8 mt-8 flex flex-col md:flex-row justify-between items-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          viewport={{ once: true }}
        >
          <p className="text-white/40 text-sm mb-6 md:mb-0">
            © {new Date().getFullYear()} {companyName}. Wszelkie prawa zastrzeżone.
          </p>
          <div className="flex flex-wrap justify-center md:justify-end gap-x-8 gap-y-3">
            {legalLinks.map(({ label, href }) => (
              <motion.a
                key={label}
                href={href}
                className="text-white/40 hover:text-gold text-sm transition-colors"
                whileHover={{ y: -2 }}
                transition={hoverSpring}
              >
                {label}
              </motion.a>
            ))}
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
