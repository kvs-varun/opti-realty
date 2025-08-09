import Layout from '@/components/Layout';
import '@/styles/globals.css';
import { motion, AnimatePresence } from 'framer-motion';
import { useRouter } from 'next/router';
import dynamic from 'next/dynamic';
import SEO from '@/components/SEO';

// Dynamically import PromotionsProvider with no SSR to avoid hydration issues
const PromotionsProvider = dynamic(
  () => import('@/components/promotions/PromotionsProvider'),
  { ssr: false }
);

export default function App({ Component, pageProps }) {
  const router = useRouter();

  return (
    <Layout>
      <SEO urlPath={router.asPath || '/'} />
      <AnimatePresence mode="wait">
        <motion.div
          key={router.route}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.4 }}
        >
          <Component {...pageProps} />
          {/* Add PromotionsProvider here to show promotional components on all pages */}
          <PromotionsProvider />
        </motion.div>
      </AnimatePresence>
    </Layout>
  );
}
