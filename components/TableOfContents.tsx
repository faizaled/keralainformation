type Heading = {
  id: string;
  text: string;
  level: number;
};

type Props = {
  headings: Heading[];
};

export default function TableOfContents({ headings }: Props) {
  if (!headings || headings.length === 0) {
    return null;
  }

  return (
    <div className="bg-teal-50 border border-teal-100 rounded-xl p-6 mb-8">
      <h2 className="text-lg font-bold mb-4">Contents</h2>

      <ul className="space-y-2 text-sm">
        {headings.map((heading, index) => (
          <li
            key={`${heading.id}-${index}`}
            className={heading.level === 3 ? "ml-4" : ""}
          >
            <a
              href={`#${heading.id}`}
              className="text-teal-800 hover:underline"
            >
              {heading.text}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}