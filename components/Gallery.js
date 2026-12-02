'use client';

import { useRef } from 'react';
import { LazyMotion, domAnimation, m, useInView, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { gallery } from '../lib/content';
import ResponsiveImage from './ResponsiveImage';

const gridVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

const imageVariants = {
  hidden: { opacity: 1, y: 0 },
  visible: { opacity: [0, 1], y: [24, 0], transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } },
};

function GalleryImage({ src, alt, reduceMotion }) {
  const frame = useRef(null);
  const { scrollYProgress } = useScroll({ target: frame, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['-4%', '4%']);

  return (
    <m.figure ref={frame} variants={imageVariants}>
      <m.div className="gallery-parallax" style={reduceMotion ? undefined : { y }}>
        <ResponsiveImage src={src} alt={alt} sizes="(max-width: 760px) 50vw, 33vw" />
      </m.div>
    </m.figure>
  );
}

export default function Gallery() {
  const root = useRef(null);
  const inView = useInView(root, { once: true, amount: 0.15 });
  const reduceMotion = useReducedMotion();

  return (
    <LazyMotion features={domAnimation}>
      <section ref={root} className="section gallery" id="gallery" aria-labelledby="gallery-title" tabIndex={-1}>
        <div className="section-inner gallery-inner">
          <div className="section-head"><h2 id="gallery-title">Life at The Space.</h2><p>Moments from training, practice and community.</p></div>
          <m.div className="gallery-grid" variants={gridVariants} initial={false} animate={inView ? 'visible' : 'hidden'}>
            {gallery.map(([src, alt]) => <GalleryImage key={src} src={src} alt={alt} reduceMotion={reduceMotion} />)}
          </m.div>
        </div>
      </section>
    </LazyMotion>
  );
}
