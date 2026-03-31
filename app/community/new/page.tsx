import CreatePostForm from '@/components/community/CreatePostForm';

export default function NewPostPage() {
  return (
    <main className="max-w-2xl mx-auto pt-24 px-6 pb-16">
      <div className="mb-8">
        <span className="inline-block text-xs font-semibold tracking-widest text-gold uppercase mb-2">
          New Post
        </span>
        <h1 className="font-display text-3xl text-navy font-bold">
          Start a Discussion
        </h1>
        <p className="text-gray-500 mt-1">
          Share your experience, ask a question, or leave a tip
        </p>
      </div>

      <CreatePostForm />
    </main>
  );
}
