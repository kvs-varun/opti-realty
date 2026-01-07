import { useRouter } from 'next/router';
import ExclusiveOfferCard from './ExclusiveOfferCard';

export default function PromotionsProvider() {
  const router = useRouter();
  const path = router?.asPath || '';

  if (path.startsWith('/project/green-wood-heights')) {
    return null;
  }

  return <ExclusiveOfferCard />;
}
