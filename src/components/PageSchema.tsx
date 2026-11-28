import { homeSchema, projectSchema } from '../config/schema';
import type { ProjectPage } from '../content/projects';
import type { WorkItem } from '../content/work';

// A block of structured data in a page (src/config/schema.ts says what is in it). It is data and nothing in it
// runs. "<" is written as its escape, so that no word in the data can close the block early.
function Schema({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }} />;
}

// The home page's: the site, the page as his profile, and him.
export const HomeSchema = () => <Schema data={homeSchema()} />;
// A project page's: the work, and that he made it.
export const ProjectSchema = ({ item, page }: { item: WorkItem; page: ProjectPage }) => <Schema data={projectSchema(item, page)} />;
