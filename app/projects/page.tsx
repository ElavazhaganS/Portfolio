import { Metadata } from 'next';
import { VscFolderOpened, VscGithub, VscLinkExternal } from 'react-icons/vsc';

import ProjectCard from '@/components/ProjectCard';
import { Repo } from '@/types';

import styles from '@/styles/ProjectsPage.module.css';

export const metadata: Metadata = {
  title: 'Projects',
};

export const revalidate = 600;

async function getRepos(): Promise<Repo[]> {
  const username = process.env.NEXT_PUBLIC_GITHUB_USERNAME;
  if (!username) return [];
  
  const res = await fetch(`https://api.github.com/users/${username}/repos?sort=pushed&per_page=100`);
  if (!res.ok) {
    console.error(`Failed to fetch repos: ${res.status}`);
    return [];
  }
  
  const data = await res.json();
  return data;
}

const ProjectsPage = async () => {
  const reposData = await getRepos();
  const repos = reposData;
  const totalProjects = repos.length;

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <header className={styles.header}>
          <div className={styles.headerTop}>
            <div className={styles.iconWrapper}>
              <VscFolderOpened className={styles.icon} size={24} />
            </div>
            <div className={styles.meta}>
              <span className={styles.count}>{totalProjects} Projects</span>
            </div>
          </div>
          
          <div className={styles.headerContent}>
            <h1 className={styles.title}>My GitHub Repositories</h1>
            <p className={styles.subtitle}>
              A collection of my open-source projects automatically synced from GitHub.
            </p>
          </div>
        </header>

        <div className={styles.projectsGrid}>
          {repos.map((repo, index) => (
            <ProjectCard 
              key={repo.id} 
              repo={repo}
              index={index + 1}
            />
          ))}
        </div>

        <footer className={styles.footer}>
          <div className={styles.footerLine} />
          <a 
            href={`https://github.com/${process.env.NEXT_PUBLIC_GITHUB_USERNAME}?tab=repositories`}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.footerLink}
          >
            <VscGithub size={18} />
            <span>Explore more on GitHub</span>
            <VscLinkExternal size={14} />
          </a>
        </footer>
      </div>
    </div>
  );
};

export default ProjectsPage;
