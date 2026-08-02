'use client';

import GenericCrudManager from '@/components/admin/GenericCrudManager';

export default function BlogAdminPage() {
  return (
    <GenericCrudManager
      title="Blog Posts"
      basePath="/blog"
      listPath="/blog/admin/all"
      sortLabel="title"
      fields={[
        { name: 'title', label: 'Title', type: 'text' },
        { name: 'excerpt', label: 'Excerpt', type: 'textarea' },
        { name: 'content', label: 'Content', type: 'textarea' },
        { name: 'coverImage', label: 'Cover Image', type: 'image' },
        { name: 'category', label: 'Category', type: 'text' },
        { name: 'tags', label: 'Tags', type: 'tags' },
        { name: 'status', label: 'Status', type: 'select', options: ['draft', 'published'] },
      ]}
    />
  );
}
