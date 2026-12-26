/** Ряд кнопок, из которых нажата одна: язык экрана, письмо имён. */
export function Segmented<T extends string>({
  label,
  describedBy,
  options,
  value,
  onChange,
}: {
  label: string;
  describedBy?: string;
  options: { value: T; text: string; lang?: string; spoken?: string }[];
  value: T;
  onChange: (value: T) => void;
}) {
  return (
    <div
      role="group"
      aria-label={label}
      aria-describedby={describedBy}
      className="flex shrink-0 rounded-md border border-black/45 dark:border-white/40"
    >
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          lang={option.lang}
          aria-label={option.spoken}
          aria-pressed={option.value === value}
          className="min-h-11 min-w-11 rounded-[5px] px-2 text-sm font-medium text-zinc-700 aria-pressed:bg-foreground aria-pressed:text-background dark:text-zinc-300"
          onClick={() => onChange(option.value)}
        >
          {option.text}
        </button>
      ))}
    </div>
  );
}
