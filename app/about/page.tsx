'use client';

import { VscGithub, VscMail, VscLinkExternal } from 'react-icons/vsc';
import Link from 'next/link';

import styles from '@/styles/AboutPage.module.css';

const AboutPage = () => {
  return (
    <div className={styles.page}>
      <div className={styles.container}>
        {/* Header */}
        <header className={styles.header}>
          <div className={styles.headerContent}>
            <div className={styles.headerText}>
              <h1 className={styles.name}>Elavazhagan S</h1>
              <p className={styles.role}>Artificial Intelligence and Data Science Student</p>
              <div className={styles.location}>
                <span className={styles.dot} />
                Dharmapuri, Tamil Nadu
              </div>
            </div>
          </div>
          
          <div className={styles.headerActions}>
            <a 
              href="https://github.com/ElavazhaganS" 
              target="_blank" 
              rel="noopener noreferrer"
              className={styles.iconButton}
            >
              <VscGithub size={20} />
            </a>
            <Link href="/contact" className={styles.iconButton}>
              <VscMail size={20} />
            </Link>
          </div>
        </header>

        <div className={styles.content}>
          {/* Bio Section */}
          <section className={styles.section}>
            <div className={styles.sectionHeader}>
              <span className={styles.sectionNumber}>01</span>
              <h2 className={styles.sectionTitle}>About</h2>
            </div>
            
            <div className={styles.sectionBody}>
              <p className={styles.paragraph}>
                Motivated Artificial Intelligence and Data Science student with strong foundation on programming, data 
                analysis and visualization. Passionate about developing intelligent and data-driven applications, with hands-on experience in building real-world software solutions and analytical systems. Seeking an opportunity to apply my technical and problem-solving skills.
              </p>
            </div>
          </section>

          {/* Experience Section */}
          <section className={styles.section}>
            <div className={styles.sectionHeader}>
              <span className={styles.sectionNumber}>02</span>
              <h2 className={styles.sectionTitle}>Experience</h2>
            </div>
            
            <div className={styles.sectionBody}>
              <div className={styles.experienceCard}>
                <div className={styles.expMeta}>
                  <span className={styles.expPeriod}>Past</span>
                </div>
                <h3 className={styles.expRole}>Intern</h3>
                <p className={styles.expCompany}>Mobifish pvt ltd | Coimbatore | Tamil Nadu</p>
                <ul className={styles.expList}>
                  <li>Completed internship in AI Agent development and created basic web modules using Python.</li>
                  <li>Learned practical skills in AI development and application building.</li>
                </ul>
              </div>
            </div>
          </section>

          {/* Skills Section */}
          <section className={styles.section}>
            <div className={styles.sectionHeader}>
              <span className={styles.sectionNumber}>03</span>
              <h2 className={styles.sectionTitle}>Skills</h2>
            </div>
            
            <div className={styles.sectionBody}>
              <div className={styles.skillsGrid}>
                <div className={styles.skillCategory}>
                  <h4 className={styles.skillTitle}>Programming</h4>
                  <div className={styles.skillTags}>
                    <span className={styles.skillTag}>Java</span>
                    <span className={styles.skillTag}>Python</span>
                    <span className={styles.skillTag}>TypeScript</span>
                  </div>
                </div>
                
                <div className={styles.skillCategory}>
                  <h4 className={styles.skillTitle}>Frameworks</h4>
                  <div className={styles.skillTags}>
                    <span className={styles.skillTag}>Pytorch</span>
                    <span className={styles.skillTag}>Tensorflow</span>
                    <span className={styles.skillTag}>FastApi</span>
                    <span className={styles.skillTag}>Flask</span>
                  </div>
                </div>
                
                <div className={styles.skillCategory}>
                  <h4 className={styles.skillTitle}>AI/ML</h4>
                  <div className={styles.skillTags}>
                    <span className={styles.skillTag}>OpenCV</span>
                    <span className={styles.skillTag}>Prompt Engineering</span>
                    <span className={styles.skillTag}>Model Training</span>
                    <span className={styles.skillTag}>Transformer</span>
                    <span className={styles.skillTag}>Inference</span>
                  </div>
                </div>
                
                <div className={styles.skillCategory}>
                  <h4 className={styles.skillTitle}>Tools</h4>
                  <div className={styles.skillTags}>
                    <span className={styles.skillTag}>Jupyter</span>
                    <span className={styles.skillTag}>Matplotlib</span>
                    <span className={styles.skillTag}>Power BI</span>
                    <span className={styles.skillTag}>Tableau</span>
                    <span className={styles.skillTag}>Excel</span>
                  </div>
                </div>

                <div className={styles.skillCategory}>
                  <h4 className={styles.skillTitle}>Cloud Tools</h4>
                  <div className={styles.skillTags}>
                    <span className={styles.skillTag}>Git</span>
                    <span className={styles.skillTag}>AWS</span>
                    <span className={styles.skillTag}>GCP</span>
                    <span className={styles.skillTag}>Docker</span>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Education Section */}
          <section className={styles.section}>
            <div className={styles.sectionHeader}>
              <span className={styles.sectionNumber}>04</span>
              <h2 className={styles.sectionTitle}>Education</h2>
            </div>
            
            <div className={styles.sectionBody}>
              <div className={styles.experienceCard}>
                <div className={styles.expMeta}>
                  <span className={styles.expPeriod}>2023 - 2027</span>
                </div>
                <h3 className={styles.expRole}>B.TECH - Artificial Intelligence & Data Science</h3>
                <p className={styles.expCompany}>Shree Venkateshwara Hi-Tech Engineering College</p>
                <p className={styles.expDesc}>CGPA: 8.25 (till 5th sem)</p>
              </div>

              <div className={styles.experienceCard}>
                <div className={styles.expMeta}>
                  <span className={styles.expPeriod}>2022 - 2023</span>
                </div>
                <h3 className={styles.expRole}>Higher Secondary Certificate</h3>
                <p className={styles.expCompany}>Model School, Dharmapuri</p>
                <p className={styles.expDesc}>Percentage: 71%</p>
              </div>

              <div className={styles.experienceCard}>
                <div className={styles.expMeta}>
                  <span className={styles.expPeriod}>2021 - 2022</span>
                </div>
                <h3 className={styles.expRole}>Secondary School Leaving Certificate</h3>
                <p className={styles.expCompany}>Model School, Dharmapuri</p>
              </div>
            </div>
          </section>
        </div>

        <footer className={styles.footer}>
          <Link href="/projects" className={styles.footerLink}>
            View my projects →
          </Link>
        </footer>
      </div>
    </div>
  );
};

export default AboutPage;
