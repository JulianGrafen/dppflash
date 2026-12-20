import { notFound } from 'next/navigation';
import { ArticleView, articleMetadata } from '@/components/landing/pages/blog/ArticleView';
import { getAllPosts, getPost } from '@/components/landing/pages/blog/posts';

type Params = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllPosts()
    .filter((post) => post.kind === 'ratgeber')
    .map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Params) {
  const post = getPost('ratgeber', (await params).slug);
  return post ? articleMetadata(post) : {};
}

export default async function RatgeberPostPage({ params }: Params) {
  const post = getPost('ratgeber', (await params).slug);
  if (!post) notFound();
  return <ArticleView post={post} />;
}
