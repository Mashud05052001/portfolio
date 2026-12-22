type TProps = {
  items: {
    _id: string;
    title: string;
    organization: string;
    period: string;
    result?: string;
    description?: string;
  }[];
};

export default function EntryList({ items }: TProps) {
  return (
    <ul className="space-y-8">
      {items.map((item) => (
        <li key={item._id}>
          <div className="flex flex-col gap-x-6 sm:flex-row sm:items-baseline sm:justify-between">
            <h3 className="font-semibold text-slate-900 dark:text-white">
              {item.title}
            </h3>
            <p className="shrink-0 text-sm text-slate-500 dark:text-slate-400">
              {item.period}
            </p>
          </div>
          <p className="mt-1 text-slate-700 dark:text-slate-200">
            {item.organization}
          </p>
          {item.result && (
            <p className="mt-1 text-sm font-medium text-blue-700 dark:text-blue-300">
              {item.result}
            </p>
          )}
          {item.description && (
            <p className="mt-1 text-sm leading-6 text-slate-600 dark:text-slate-300">
              {item.description}
            </p>
          )}
        </li>
      ))}
    </ul>
  );
}
