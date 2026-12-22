import React, { useEffect, useId, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  ArrowUpRight,
  BrainCircuit,
  ChevronDown,
  Layers3,
  Workflow,
} from 'lucide-react';
import './ProductCardNav.css';

const productCards = [
  {
    label: 'Workspace',
    description: 'Bring customers, projects and business performance into one connected view.',
    icon: Layers3,
    tone: 'workspace',
    links: [
      { label: 'Business ecosystem', href: '#ecosystem' },
      { label: 'Business insights', href: '#insights' },
    ],
  },
  {
    label: 'Intelligence',
    description: 'Turn business context into clearer decisions and connected action.',
    icon: BrainCircuit,
    tone: 'intelligence',
    links: [
      { label: 'AI assistant', href: '#ai-assistant' },
      { label: 'Workflow automation', href: '#automation' },
    ],
  },
  {
    label: 'Operations',
    description: 'Explore how ORVANTA adapts to the way different businesses work.',
    icon: Workflow,
    tone: 'operations',
    links: [
      { label: 'Business solutions', href: '#solutions' },
      { label: 'How it works', href: '/how-it-works' },
    ],
  },
];

/**
 * Product-only adaptation of the React Bits CardNav pattern.
 * It lives inside ORVANTA's existing floating navigation so the approved
 * logo, secondary links and CTA remain unchanged.
 */
export default function ProductCardNav({ homePrefix = '', mobile = false, onNavigate }) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef(null);
  const triggerRef = useRef(null);
  const contentId = useId();
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (!open) return undefined;

    const handlePointerDown = (event) => {
      if (event.target instanceof Node && !rootRef.current?.contains(event.target)) {
        setOpen(false);
      }
    };

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setOpen(false);
        triggerRef.current?.focus();
      }
    };

    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [open]);

  const resolveHref = (href) => {
    if (!href) return undefined;
    if (href.startsWith('#')) return `${homePrefix}${href}`;
    return href;
  };

  const handleNavigate = () => {
    setOpen(false);
    onNavigate?.();
  };

  return (
    <div
      ref={rootRef}
      className={`product-card-nav ${mobile ? 'product-card-nav--mobile' : ''}`}
      data-open={open ? '' : undefined}
    >
      <button
        ref={triggerRef}
        type="button"
        className="product-card-nav__trigger"
        aria-expanded={open}
        aria-controls={contentId}
        aria-haspopup="true"
        onClick={() => setOpen((value) => !value)}
      >
        <span>Product</span>
        <ChevronDown size={13} strokeWidth={1.8} aria-hidden="true" />
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={contentId}
            className="product-card-nav__panel"
            aria-label="Explore ORVANTA product areas"
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 12, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 8, scale: 0.99 }}
            transition={{ duration: reducedMotion ? 0.01 : 0.24, ease: [0.2, 0.8, 0.2, 1] }}
          >
            <div className="product-card-nav__intro">
              <span className="product-card-nav__eyebrow"><i /> EXPLORE THE PLATFORM</span>
              <strong>One connected product. Every moving part.</strong>
              <span>Choose an area to explore the ORVANTA workspace.</span>
            </div>

            <div className="product-card-nav__cards">
              {productCards.map((card, index) => {
                const Icon = card.icon;
                return (
                  <motion.article
                    key={card.label}
                    className={`product-card-nav__card product-card-nav__card--${card.tone}`}
                    initial={reducedMotion ? false : { opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: reducedMotion ? 0.01 : 0.28, delay: reducedMotion ? 0 : index * 0.055, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <div className="product-card-nav__card-icon"><Icon size={18} strokeWidth={1.7} /></div>
                    <div className="product-card-nav__card-copy">
                      <h3>{card.label}</h3>
                      <p>{card.description}</p>
                    </div>
                    <div className="product-card-nav__card-links">
                      {card.links.map((link) => (
                        <a key={link.label} href={resolveHref(link.href)} onClick={handleNavigate}>
                          <span>{link.label}</span>
                          <ArrowUpRight size={14} strokeWidth={1.8} aria-hidden="true" />
                        </a>
                      ))}
                    </div>
                  </motion.article>
                );
              })}
            </div>
            <div className="product-card-nav__footer">
              <span><i /> SIX CONNECTED MODULES</span>
              <span>ONE SHARED BUSINESS CONTEXT</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
