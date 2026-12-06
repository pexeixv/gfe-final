import matter from 'gray-matter';

// A small utility to parse frontmatter manually since gray-matter is a Node.js library 
// and might not bundle perfectly in browser if it relies on Buffer or path,
// but wait, gray-matter has a browser build. Let's see if we can use it.
// Actually, import.meta.glob with vite can be parsed using custom plugins, or we can just parse it manually
// if it's simple enough.
// A simpler manual parse for frontmatter:

function parseFrontmatter(markdown: string) {
  const match = markdown.match(/---\n([\s\S]*?)\n---(?:\n([\s\S]*))?/);
  if (!match) return { data: {}, content: markdown };

  const [, frontmatter, content] = match;
  const data: Record<string, any> = {};
  
  frontmatter.split('\n').forEach(line => {
    const splitIndex = line.indexOf(':');
    if (splitIndex !== -1) {
      const key = line.slice(0, splitIndex).trim();
      let value = line.slice(splitIndex + 1).trim();
      
      try {
        // Try parsing JSON if it looks like an array or string
        if (value.startsWith('[')) {
          // Replace single quotes with double quotes for valid JSON
          value = JSON.parse(value.replace(/'/g, '"'));
        } else if (value.startsWith('"')) {
          value = JSON.parse(value);
        }
      } catch(e) {}
      
      data[key] = value;
    }
  });

  return { data, content };
}

export type Project = {
  title: string;
  slug: string;
  thumbnail: string;
  span: string;
  categories: string[];
  videos: string[];
  images: string[];
  content: string;
};

const rawProjects = (import.meta as any).glob('../content/projects/*.md', { query: '?raw', import: 'default', eager: true });

const priorityOrder = [
  'indian-racing-festival',
  'radico-khaitan',
  'z-pop-dream'
];

export const projects: Project[] = Object.values(rawProjects)
  .map((markdown: any) => {
    const { data, content } = parseFrontmatter(markdown);
    return {
      title: data.title || '',
      slug: data.slug || '',
      thumbnail: data.thumbnail || '',
      span: data.span || 'md:col-span-4 lg:col-span-4',
      categories: Array.isArray(data.categories) ? data.categories : [],
      videos: Array.isArray(data.videos) ? data.videos : [],
      images: Array.isArray(data.images) ? data.images : [],
      content: (content || '').trim(),
    };
  })
  .sort((a, b) => {
    const indexA = priorityOrder.indexOf(a.slug);
    const indexB = priorityOrder.indexOf(b.slug);

    if (indexA !== -1 && indexB !== -1) return indexA - indexB;
    if (indexA !== -1) return -1;
    if (indexB !== -1) return 1;
    return 0;
  });

