import { VscLinkExternal, VscStarFull, VscRepoForked, VscArchive, VscCircleFilled, VscGithub } from 'react-icons/vsc';

import { Repo } from '@/types';

import styles from '@/styles/ProjectCard.module.css';

interface ProjectCardProps {
  repo: Repo;
  index: number;
}

const formatDate = (dateString: string) => {
  const options: Intl.DateTimeFormatOptions = { year: 'numeric', month: 'short', day: 'numeric' };
  return new Date(dateString).toLocaleDateString(undefined, options);
};

const formatSize = (kb: number) => {
  if (kb < 1024) return `${kb} KB`;
  return `${(kb / 1024).toFixed(1)} MB`;
};

const ProjectCard = ({ repo, index }: ProjectCardProps) => {
  const generateGradient = (name: string) => {
    // Generate a consistent gradient based on the repository name
    const hash = name.split('').reduce((acc, char) => char.charCodeAt(0) + ((acc << 5) - acc), 0);
    const color1 = `hsl(${Math.abs(hash) % 360}, 70%, 60%)`;
    const color2 = `hsl(${Math.abs(hash * 2) % 360}, 80%, 40%)`;
    return `linear-gradient(135deg, ${color1}, ${color2})`;
  };

  return (
    <div className={styles.card}>
      <div 
        className={styles.banner} 
        style={{ background: generateGradient(repo.name) }}
      >
        <span className={styles.bannerText}>{repo.name.substring(0, 2).toUpperCase()}</span>
      </div>
      
      <div className={styles.content}>
        <div className={styles.header}>
          <div className={styles.titleWrapper}>
            <h3 className={styles.title}>{repo.name}</h3>
            {repo.archived && (
              <span className={styles.archivedBadge}>
                <VscArchive size={12} /> Archived
              </span>
            )}
          </div>
          <span className={styles.date}>Updated: {formatDate(repo.updated_at)}</span>
        </div>
        
        <p className={styles.description}>
          {repo.description || 'No description provided.'}
        </p>

        <div className={styles.meta}>
          {repo.language && (
            <div className={styles.metaItem}>
              <VscCircleFilled size={12} className={styles.languageIcon} />
              <span>{repo.language}</span>
            </div>
          )}
          <div className={styles.metaItem}>
            <VscStarFull size={14} className={styles.starIcon} />
            <span>{repo.stargazers_count}</span>
          </div>
          <div className={styles.metaItem}>
            <VscRepoForked size={14} />
            <span>{repo.forks}</span>
          </div>
          <div className={styles.metaItem}>
            <span className={styles.size}>{formatSize(repo.size)}</span>
          </div>
        </div>

        {repo.topics && repo.topics.length > 0 && (
          <div className={styles.topics}>
            {repo.topics.slice(0, 4).map(topic => (
              <span key={topic} className={styles.topic}>{topic}</span>
            ))}
            {repo.topics.length > 4 && (
              <span className={styles.topic}>+{repo.topics.length - 4} more</span>
            )}
          </div>
        )}

        <div className={styles.actions}>
          <a
            href={repo.html_url}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.actionButton}
          >
            <VscGithub size={16} /> Repository
          </a>
          {repo.homepage && (
            <a
              href={repo.homepage}
              target="_blank"
              rel="noopener noreferrer"
              className={`${styles.actionButton} ${styles.primaryButton}`}
            >
              Live Demo <VscLinkExternal size={14} />
            </a>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;
