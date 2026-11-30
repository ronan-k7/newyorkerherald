import { redirect } from 'next/navigation';
import { HERRERA_AUDIT_URL } from '@/data/herreraAuditArticle';

export default function HerreraAuditRedirectPage() {
  redirect(HERRERA_AUDIT_URL);
}
