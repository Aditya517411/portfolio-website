import { apiGet } from '@/lib/api';
import type {
  SiteSettings, Project, Education, Experience, Certification, Skill, BlogPost, SocialLink, Resume,
} from '@/lib/types';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import About from '@/components/About';
import SkillsGrid from '@/components/SkillsGrid';
import Timeline from '@/components/Timeline';
import ProjectsGrid from '@/components/ProjectsGrid';
import CertificationsGrid from '@/components/CertificationsGrid';
import BlogPreview from '@/components/BlogPreview';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

export const revalidate = 60;

export default async function HomePage() {
  const [settings, projects, education, experience, certifications, skills, posts, socialLinks, resume] =
    await Promise.all([
      apiGet<SiteSettings>('/settings'),
      apiGet<Project[]>('/projects'),
      apiGet<Education[]>('/education'),
      apiGet<Experience[]>('/experience'),
      apiGet<Certification[]>('/certifications'),
      apiGet<Skill[]>('/skills'),
      apiGet<BlogPost[]>('/blog'),
      apiGet<SocialLink[]>('/social-links'),
      apiGet<Resume>('/resume'),
    ]);

  // First-run fallback so the page still renders sensibly before any admin content exists.
  const safeSettings: SiteSettings =
    settings || ({
      name: 'Aditya',
      roles: ['Cybersecurity Student', 'Full Stack Developer'],
      stats: { totalProjects: 0, certifications: 0, labsSolved: 0, tryHackMeRank: '', githubRepos: 0, yearsLearning: 0, blogPosts: 0 },
      introduction: '', biography: '', careerGoal: '', mission: '', vision: '', professionalSummary: '',
      interests: [], languages: [], softSkills: [], officeAddress: '', workingHours: '', whatsapp: '', telegram: '',
      seoTitle: '', seoDescription: '', theme: { mode: 'system', accent: '#7c5cff', secondaryAccent: '#4fd8ff' },
    } as SiteSettings);

  return (
    <main>
      <Navbar name={safeSettings.name} />
      <Hero settings={safeSettings} resumeUrl={resume?.file?.url} />
      <About settings={safeSettings} />
      <SkillsGrid skills={skills || []} />
      <Timeline title="Education" education={education || []} />
      <Timeline title="Experience" experience={experience || []} />
      <ProjectsGrid projects={projects || []} />
      <CertificationsGrid certifications={certifications || []} />
      <BlogPreview posts={posts || []} />
      <Contact settings={safeSettings} socialLinks={socialLinks || []} />
      <Footer name={safeSettings.name} />
    </main>
  );
}
