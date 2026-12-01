import { permanentRedirect } from 'next/navigation';
import { VAZQUEZ_NOV2019_URL } from '@/data/vazquezNov2019Article';

export default function VazquezNov2019RedirectPage() {
  permanentRedirect(VAZQUEZ_NOV2019_URL);
}
