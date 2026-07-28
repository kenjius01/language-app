type Props = {
  children: React.ReactNode;
};

export const StickyWrapper = ({ children }: Props) => {
  return (
    <aside className="sticky top-6 hidden h-fit w-88 shrink-0 self-start xl:block">
      <div className="flex flex-col gap-y-4">{children}</div>
    </aside>
  );
};
