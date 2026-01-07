import Head from 'next/head';
import Hero from '@/components/Hero';
import Features from '@/components/Features';
import ExclusiveOffers from '@/components/ExclusiveOffers';
import { motion } from 'framer-motion';
import SEO from '@/components/SEO';

export default function Home() {
  return (
    <>
      <SEO
        urlPath="/"
        title="Opti Realty | Cashback & Rental Return Real Estate Investments"
        description="Invest smarter with Opti Realty’s unique cashback and rental return model. Explore projects and own property with just 10% down payment."
        keywords="Opti Realty, Opti, real estate investment, cashback, rental returns, property Hyderabad"
      />
      <div>
      <Hero
        heading="Own More. Pay Less. Profit Always."
        subheading="Real Estate reimagined with Cashback + Rental Earnings. Own property for just 10% of its value."
        cta1="Book a Visit"
        cta1Link="/contact"
        cta2="Explore Projects"
        cta2Link="/projects"
      />
      <Features />
      <ExclusiveOffers />

    </div>
    </>
  );
}
