// Theory/index.jsx — wraps all 5 steps with scroll-triggered reveal
import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import Step1 from './Step1';
import Step2 from './Step2';
import Step3 from './Step3';
import Step4 from './Step4';
import Step5 from './Step5';

function TheorySection({ children, delay = 0 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 60 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.9, delay, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  );
}

export default function Theory() {
  return (
    <section id="theory" className="relative py-32 px-6">
      {/* Section header */}
      <div className="max-w-4xl mx-auto mb-24 text-center">
        <div className="section-tag justify-center">From Zero to Quantum</div>
        <h2 className="heading-lg font-display mt-4">
          Theory Module
        </h2>
        <p className="mt-4 text-[#7ab3cc] max-w-2xl mx-auto leading-relaxed">
          Five progressive steps that take you from a classical coin flip to understanding
          why the Deutsch Algorithm needs only a single quantum query.
        </p>
      </div>

      {/* Step numbering sidebar */}
      <div className="max-w-5xl mx-auto space-y-32">
        <TheorySection delay={0}><Step1 /></TheorySection>
        <TheorySection delay={0.1}><Step2 /></TheorySection>
        <TheorySection delay={0.1}><Step3 /></TheorySection>
        <TheorySection delay={0.1}><Step4 /></TheorySection>
        <TheorySection delay={0.1}><Step5 /></TheorySection>
      </div>
    </section>
  );
}
