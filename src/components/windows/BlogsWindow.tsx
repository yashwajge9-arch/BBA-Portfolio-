import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, BookOpen } from 'lucide-react';
import {
  BLOG_CATEGORIES,
  BLOG_POSTS,
  BlogCategory,
  BlogPost,
} from '../../data/portfolioData';

export const BlogsWindow: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<BlogCategory>('All Posts');
  const [activePostId, setActivePostId] = useState<string | null>(null);

  const filteredPosts =
    selectedCategory === 'All Posts'
      ? BLOG_POSTS
      : BLOG_POSTS.filter((post) => post.category === selectedCategory);

  const activePost: BlogPost | null =
    activePostId ? BLOG_POSTS.find((p) => p.id === activePostId) ?? null : null;

  const handleSelectCategory = (category: BlogCategory) => {
    setSelectedCategory(category);
    setActivePostId(null);
  };

  return (
    <div className="flex-1 min-h-0 flex flex-col sm:flex-row">
      {/* Left Category Sidebar */}
      <aside
        aria-label="Blog categories"
        className="w-full sm:w-[206px] shrink-0 bg-[#F9FAFB] dark:bg-[#252528] border-b sm:border-b-0 sm:border-r border-[#E5E7EB] dark:border-white/10 p-3 flex sm:flex-col gap-1.5 overflow-x-auto sm:overflow-y-auto mac-scroll transition-colors duration-500"
      >
        <div className="hidden sm:block px-2.5 pb-1 text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#9CA3AF] dark:text-[#8E8E93]">
          Categories
        </div>
        <div className="flex sm:flex-col gap-1 min-w-max sm:min-w-0">
          {BLOG_CATEGORIES.map((category) => {
            const isActive = category === selectedCategory && !activePost;
            const count =
              category === 'All Posts'
                ? BLOG_POSTS.length
                : BLOG_POSTS.filter((p) => p.category === category).length;

            return (
              <button
                key={category}
                type="button"
                onClick={() => handleSelectCategory(category)}
                className={`relative flex items-center justify-between gap-2 px-3 py-1.5 rounded-[8px] text-[13px] font-medium whitespace-nowrap transition-colors ${
                  isActive
                    ? 'text-[#1D4ED8] dark:text-white'
                    : 'text-[#4B5563] dark:text-[#AEAEB2] hover:text-[#111827] dark:hover:text-white'
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="blogs-category-pill"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    className="absolute inset-0 rounded-[8px] bg-[#DBEAFE] dark:bg-[#0A84FF]/30"
                  />
                )}
                <span className="relative z-10">{category}</span>
                <span className="relative z-10 text-[11px] font-tabular opacity-65">
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        <div className="hidden sm:flex mt-auto pt-4 px-2.5 items-center gap-1.5 text-[11px] text-[#9CA3AF] dark:text-[#8E8E93]">
          <BookOpen className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span>{BLOG_POSTS.length} published guides</span>
        </div>
      </aside>

      {/* Right Content Pane: List OR Full Article Reader */}
      <div className="flex-1 min-h-0 bg-white dark:bg-[#1C1C1E] overflow-y-auto mac-scroll px-5 sm:px-8 py-6 selectable-text transition-colors duration-500">
        <AnimatePresence mode="wait">
          {activePost ? (
            <motion.article
              key={`post-${activePost.id}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="max-w-[620px]"
            >
              <button
                type="button"
                onClick={() => setActivePostId(null)}
                className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#2563EB] dark:text-[#60A5FA] hover:underline underline-offset-4 mb-5"
              >
                <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                <span>All Blogs</span>
              </button>

              {/* Unboxed clean metadata */}
              <div className="flex flex-wrap items-center gap-2 text-[12px] text-[#6B7280] dark:text-[#AEAEB2]">
                <span className="font-semibold text-[#1D4ED8] dark:text-[#60A5FA]">
                  {activePost.category}
                </span>
                <span aria-hidden="true">·</span>
                <span className="font-tabular">{activePost.publishedAt}</span>
                <span aria-hidden="true">·</span>
                <span className="font-tabular">{activePost.readTime}</span>
              </div>

              <h2
                className="mt-2.5 text-[24px] sm:text-[28px] font-bold tracking-[-0.025em] text-[#111827] dark:text-[#F5F5F7] leading-[1.2]"
                style={{ textWrap: 'balance' }}
              >
                {activePost.title}
              </h2>

              <p className="mt-3 text-[15px] text-[#4B5563] dark:text-[#D1D5DB] leading-[1.68]">
                {activePost.excerpt}
              </p>

              {/* Article Sections */}
              <div className="mt-7 space-y-6 border-t border-[#E5E7EB] dark:border-white/10 pt-6">
                {activePost.sections.map((section) => (
                  <section key={section.heading}>
                    <h3 className="text-[17px] font-semibold tracking-[-0.015em] text-[#111827] dark:text-[#F5F5F7]">
                      {section.heading}
                    </h3>
                    {section.paragraphs?.map((para) => (
                      <p
                        key={para}
                        className="mt-2 text-[14.5px] text-[#374151] dark:text-[#D1D5DB] leading-[1.72]"
                      >
                        {para}
                      </p>
                    ))}
                    {section.bullets && (
                      <ul className="mt-2.5 space-y-2">
                        {section.bullets.map((bullet) => (
                          <li
                            key={bullet}
                            className="text-[14.5px] text-[#374151] dark:text-[#D1D5DB] leading-[1.65] flex items-start gap-2.5"
                          >
                            <span className="text-[#2563EB] dark:text-[#60A5FA] font-bold shrink-0">
                              ·
                            </span>
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </section>
                ))}
              </div>

              {/* Key Takeaways Box */}
              <div className="mt-7 rounded-[16px] bg-[#F3F4F6] dark:bg-[#2C2C2E] p-5">
                <div className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#6B7280] dark:text-[#AEAEB2]">
                  Key Takeaways
                </div>
                <ul className="mt-2.5 space-y-1.5">
                  {activePost.takeaways.map((item) => (
                    <li
                      key={item}
                      className="text-[14px] font-medium text-[#111827] dark:text-[#F5F5F7] leading-[1.58] flex items-start gap-2"
                    >
                      <span className="text-[#2563EB] dark:text-[#60A5FA] shrink-0">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* SEO Keywords metadata footer */}
              <div className="mt-6 pt-4 border-t border-[#E5E7EB] dark:border-white/10 text-[12px] text-[#6B7280] dark:text-[#AEAEB2]">
                Topics:{' '}
                <span className="text-[#374151] dark:text-[#D1D5DB] font-medium">
                  {activePost.keywords.join(' · ')}
                </span>
              </div>
            </motion.article>
          ) : (
            <motion.div
              key={`list-${selectedCategory}`}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="pb-4 border-b border-[#E5E7EB] dark:border-white/10">
                <h2 className="text-[20px] font-bold tracking-[-0.02em] text-[#111827] dark:text-[#F5F5F7]">
                  {selectedCategory === 'All Posts' ? 'Digital Business Blogs' : selectedCategory}
                </h2>
                <p className="text-[13px] text-[#6B7280] dark:text-[#AEAEB2] mt-0.5">
                  Practical essays on Local SEO, D2C growth, e-commerce UX, and digital strategy.
                </p>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-3.5">
                {filteredPosts.map((post) => (
                  <button
                    key={post.id}
                    type="button"
                    onClick={() => setActivePostId(post.id)}
                    className="group text-left w-full rounded-[16px] p-4 sm:p-5 bg-[#F9FAFB] dark:bg-[#252528] hover:bg-[#F1F5F9] dark:hover:bg-[#2C2C30] border border-[#E5E7EB] dark:border-white/10 hover:border-[#BFDBFE] dark:hover:border-[#60A5FA]/50 transition-all"
                  >
                    <div className="flex flex-wrap items-center gap-2 text-[11.5px] text-[#6B7280] dark:text-[#AEAEB2]">
                      <span className="font-semibold text-[#1D4ED8] dark:text-[#60A5FA]">
                        {post.category}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="font-tabular">{post.publishedAt}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-tabular">{post.readTime}</span>
                    </div>

                    <h3 className="mt-1.5 text-[16px] sm:text-[17px] font-bold tracking-[-0.015em] text-[#111827] dark:text-[#F5F5F7] group-hover:text-[#1D4ED8] dark:group-hover:text-[#60A5FA] transition-colors leading-snug">
                      {post.title}
                    </h3>

                    <p className="mt-1.5 text-[13.5px] text-[#4B5563] dark:text-[#AEAEB2] leading-[1.6]">
                      {post.excerpt}
                    </p>

                    <div className="mt-3 flex items-center justify-between gap-2 text-[12.5px]">
                      <span className="text-[#9CA3AF] dark:text-[#8E8E93] truncate">
                        {post.keywords.slice(0, 3).join(' · ')}
                      </span>
                      <span className="inline-flex items-center gap-1 font-semibold text-[#2563EB] dark:text-[#60A5FA] shrink-0 group-hover:translate-x-0.5 transition-transform">
                        <span>Read</span>
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
