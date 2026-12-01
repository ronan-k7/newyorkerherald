import { randomUUID } from 'node:crypto';
import { query } from '@/lib/database.mjs';
import { sessionUser } from '@/lib/memberSession';
import { getArticleById } from '@/data/newsData';
import type { Comment } from '@/types/news';

export async function GET(req: Request) {
  const articleId = new URL(req.url).searchParams.get('articleId');
  try {
    const rows = articleId ? await query('SELECT payload FROM comments WHERE articleId = ? ORDER BY createdAt DESC, id DESC', [articleId]) : [];
    const comments = rows.map((row: { payload: string }) => JSON.parse(row.payload));
    return Response.json({ comments, count: comments.length });
  } catch {
    return Response.json({ success: false }, { status: 503 });
  }
}

export async function POST(req: Request) {
  try {
    const user = await sessionUser();
    if (!user) return Response.json({ success: false }, { status: 401 });
    const data = await req.json().catch(() => null);
    if (typeof data?.articleId !== 'string' || !getArticleById(data.articleId) ||
        typeof data.content !== 'string' || !data.content.trim() || data.content.length > 5000) {
      return Response.json({ success: false }, { status: 400 });
    }
    const comment: Comment = {
      id: randomUUID(), articleId: data.articleId, authorName: user.name, authorRole: user.role,
      content: data.content.trim(), createdAt: new Date().toISOString(), likes: 0
    };
    await query('INSERT INTO comments VALUES (?, ?, ?, ?)', [comment.id, comment.articleId, JSON.stringify(comment), comment.createdAt]);
    return Response.json({ success: true, comment }, { status: 201 });
  } catch {
    return Response.json({ success: false }, { status: 503 });
  }
}
