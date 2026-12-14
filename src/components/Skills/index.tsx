import useReveal from '@site/src/hooks/useReveal';
import SkillCard from './SkillCard';
import SkillGallery, {type Skill} from './SkillGallery';
import styles from './styles.module.css';

const skills: Skill[] = [
  {
    name: 'HTML',
    icon: 'html.svg',
    items: [
      'User-friendly navigation menus',
      'Responsive web design',
      'Contact forms and login pages',
      'Semantic page structure',
    ],
  },
  {
    name: 'CSS',
    icon: 'css.svg',
    items: [
      'Responsive layouts',
      'Flexbox and Grid',
      'Transitions and animations',
      'Hover effects',
    ],
  },
  {
    name: 'Static site generator',
    icon: 'static-site.svg',
    items: [
      'Docusaurus portfolio and blog',
      'Custom React components',
      'Docs written in Markdown',
      'Deployment to GitHub Pages',
    ],
  },
  {
    name: 'Python',
    icon: 'python.svg',
    items: [
      'Automating recurring tasks',
      'Small command line tools',
      'Working with files and APIs',
    ],
  },
  {
    name: 'Shell scripting',
    icon: 'shell.svg',
    items: [
      'Server setup with Bash',
      'Automating routine work',
      'Working on Linux systems',
    ],
  },
  {
    name: 'Yaml',
    icon: 'yaml.svg',
    items: [
      'GitHub Actions workflows',
      'Docker Compose files',
      'Application configuration',
    ],
  },
  {
    name: 'Container',
    icon: 'container.svg',
    items: [
      'Writing Dockerfiles',
      'Multi-container apps with Compose',
      'Hosting services in containers',
    ],
  },
  {
    name: 'CI/CD with GitHub Actions',
    shortName: 'CI/CD',
    icon: 'github-actions.svg',
    items: [
      'Automated builds and checks',
      'Automatic pull requests',
      'Deployment to GitHub Pages',
    ],
  },
  {
    name: 'IT Security',
    icon: 'it-security.svg',
    items: [
      'OWASP Juice Shop challenges',
      'Finding web vulnerabilities',
      'Understanding how to fix them',
    ],
  },
];

export default function Skills(): JSX.Element {
  const {ref, reveal} = useReveal<HTMLHeadingElement>();

  return (
    <section id="skills" className={styles.skills}>
      <h2 ref={ref} className={styles.title} data-reveal={reveal}>
        My skills
      </h2>
      <ul className={styles.grid}>
        {skills.map((skill, index) => (
          <SkillCard key={skill.name} index={index} {...skill} />
        ))}
      </ul>
      <SkillGallery skills={skills} />
    </section>
  );
}
