type Resource = {
  title: string;
  url: string;
};

type Props = {
  resources?: Resource[];
};

export default function OfficialResources({ resources = [] }: Props) {
  if (!resources.length) return null;

  return (
    <div className="bg-slate-50 border rounded-2xl p-6 mt-10">
      <h2 className="text-xl font-bold mb-4 text-slate-900">
        Official Resources
      </h2>

      <ul className="space-y-3 text-sm">
        {resources.map((resource) => (
          <li key={resource.url}>
            <a
              href={resource.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-teal-700 hover:underline"
            >
              {resource.title} ↗
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}