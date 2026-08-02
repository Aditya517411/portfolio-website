'use client';

import GenericCrudManager from '@/components/admin/GenericCrudManager';

export default function ProjectsAdminPage() {
  return (
    <GenericCrudManager
      title="Projects"
      basePath="/projects"
      listPath="/projects/admin/all"
      sortLabel="title"
      fields={[
        { name: 'title', label: 'Title', type: 'text' },
        { name: 'summary', label: 'Summary (short)', type: 'textarea' },
        { name: 'description', label: 'Description', type: 'textarea' },
        { name: 'challenges', label: 'Challenges', type: 'textarea' },
        { name: 'solutions', label: 'Solutions', type: 'textarea' },
        { name: 'lessonsLearned', label: 'Lessons Learned', type: 'textarea' },
        { name: 'coverImage', label: 'Cover Image', type: 'image' },
        { name: 'logo', label: 'Project Logo', type: 'image' },
        { name: 'documentation', label: 'Documentation (PDF)', type: 'image' },
        { name: 'videoUrl', label: 'Video URL', type: 'text' },
        { name: 'githubUrl', label: 'GitHub URL', type: 'text' },
        { name: 'liveUrl', label: 'Live Demo URL', type: 'text' },
        { name: 'figmaUrl', label: 'Figma URL', type: 'text' },
        { name: 'techStack', label: 'Tech Stack', type: 'tags' },
        { name: 'category', label: 'Category', type: 'text' },
        { name: 'tags', label: 'Tags', type: 'tags' },
        { name: 'featured', label: 'Featured', type: 'checkbox' },
        { name: 'status', label: 'Status', type: 'select', options: ['draft', 'published'] },
        { name: 'completionDate', label: 'Completion Date', type: 'date' },
        { name: 'order', label: 'Display Order', type: 'number' },
      ]}
    />
  );
}
