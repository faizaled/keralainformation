import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { remark } from "remark";
import html from "remark-html";
import readingTime from "reading-time";

const contentDirectory = path.join(process.cwd(), "content/services");

function formatDate(value: unknown) {
  if (!value) return "";

  const date = value instanceof Date ? value : new Date(String(value));

  return date.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

function slugify(text: string) {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

function extractHeadings(markdown: string) {
  const headingMatches = markdown.matchAll(/^#{2,3}\s+(.+)$/gm);

  return Array.from(headingMatches).map((match) => {
    const headingLine = match[1].trim();
    const level = match[0].startsWith("###") ? 3 : 2;
    const id = slugify(headingLine);

    return {
      text: headingLine,
      id,
      level,
    };
  });
}

export async function getServiceBySlug(slug: string) {
  const fullPath = path.join(contentDirectory, `${slug}.md`);
  const fileContents = fs.readFileSync(fullPath, "utf8");

  const { data, content } = matter(fileContents);

  const normalizedContent = content.replace(/\r\n/g, "\n");

  const headings = extractHeadings(normalizedContent);
  const readTime = readingTime(normalizedContent).text;
  const formattedDate = formatDate(data.updated);

  const processedContent = await remark()
    .use(html)
    .process(normalizedContent);

  let contentHtml = processedContent.toString();

  if (headings.length > 0) {
    let headingIndex = 0;
    contentHtml = contentHtml.replace(
      /<h([23])>(.*?)<\/h\1>/gi,
      (match, level, innerHtml) => {
        const heading = headings[headingIndex];
        headingIndex += 1;

        if (!heading || Number(level) !== heading.level) {
          return match;
        }

        return `<h${heading.level} id="${heading.id}">${innerHtml}</h${heading.level}>`;
      },
    );
  }

  return {
    slug,
    frontmatter: data,
    contentHtml,
    headings,
    readTime,
    formattedDate,
  };
}