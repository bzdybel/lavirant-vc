import { useState } from "react";
import { Link } from "wouter";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/brand/logo";
import { checkoutPath, mainNav, orderCtaLabel } from "@/config/site";
import { useScrolled } from "@/hooks/use-scrolled";
import { hoverSpring } from "@/lib/motion";

const iconSwap = (from: number) => ({
  initial: { rotate: from, opacity: 0 },
  animate: { rotate: 0, opacity: 1 },
  exit: { rotate: -from, opacity: 0 },
  transition: { duration: 0.2 },
});

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const scrolled = useScrolled();
  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? "py-2" : "py-6"}`}
    >
      <div className="absolute inset-0 bg-navy bg-opacity-90 backdrop-blur-sm transition-all duration-300" />
      <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-gold/0 via-gold to-gold/0" />

      <nav className="container mx-auto px-6 flex justify-between items-center relative z-10">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Link href="/" aria-label="Strona główna">
            <Logo textClassName="text-3xl" />
          </Link>
        </motion.div>

        <motion.div
          className="hidden md:flex items-center space-x-10"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.5 }}
        >
          {mainNav.map((item) => (
            <motion.a
              key={item.href}
              href={item.href}
              className="text-white hover:text-gold transition-colors relative group"
              whileHover={{ scale: 1.05 }}
              transition={hoverSpring}
            >
              {item.label}
              <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-gold transition-all duration-300 group-hover:w-full" />
            </motion.a>
          ))}
        </motion.div>

        <motion.div
          className="flex items-center space-x-4"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4, duration: 0.5 }}
        >
          <motion.div whileHover={{ scale: 1.05 }} transition={hoverSpring}>
            <Button
              asChild
              variant="gold"
              className="hidden md:block px-6 py-2 overflow-hidden relative"
            >
              <Link href={checkoutPath}>
                <span className="relative z-10">{orderCtaLabel}</span>
                <span className="absolute inset-0 w-full h-full bg-white/20 transform -translate-x-full skew-x-12 transition-transform duration-700 ease-out hover:translate-x-0" />
              </Link>
            </Button>
          </motion.div>
          <button
            className="md:hidden text-white relative overflow-hidden"
            onClick={() => setIsMenuOpen((open) => !open)}
            aria-label="Przełącz menu"
            aria-expanded={isMenuOpen}
          >
            <AnimatePresence mode="wait">
              {isMenuOpen ? (
                <motion.div key="close" {...iconSwap(-90)}>
                  <X className="h-7 w-7" />
                </motion.div>
              ) : (
                <motion.div key="menu" {...iconSwap(90)}>
                  <Menu className="h-7 w-7" />
                </motion.div>
              )}
            </AnimatePresence>
          </button>
        </motion.div>
      </nav>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            className="absolute top-full left-0 right-0 bg-navy border-t border-gold/10"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="container mx-auto px-6 py-4 flex flex-col space-y-4">
              {mainNav.map((item, index) => (
                <motion.a
                  key={item.href}
                  href={item.href}
                  className="block py-3 text-white hover:text-gold transition-colors border-b border-navy-light"
                  onClick={closeMenu}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1, duration: 0.3 }}
                >
                  {item.label}
                </motion.a>
              ))}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.3 }}
              >
                <Button asChild variant="gold" className="w-full py-3">
                  <Link href={checkoutPath} onClick={closeMenu}>
                    {orderCtaLabel}
                  </Link>
                </Button>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
