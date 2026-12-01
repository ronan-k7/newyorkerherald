import { permanentRedirect } from 'next/navigation';
import { HERRERA_AUDIT_URL } from '@/data/herreraAuditArticle';

export default function HerreraAuditRedirectPage() {
  permanentRedirect(HERRERA_AUDIT_URL);
}
