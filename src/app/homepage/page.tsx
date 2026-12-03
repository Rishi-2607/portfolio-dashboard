import type { Metadata } from 'next';
import HomepageInteractive from './components/HomepageInteractive';

export const metadata: Metadata = {
  title: 'Home',
  description: 'Selected work, experience, and ways to work with full-stack developer Rishikant Yadav.',
};

export default function Homepage() {
  return <HomepageInteractive />;
}
