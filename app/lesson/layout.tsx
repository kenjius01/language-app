type Props = {
  children: React.ReactNode;
};

const LessonLayout = ({ children }: Props) => {
  return (
    <div className="min-h-dvh bg-background text-foreground">
      <div className="min-h-dvh w-full">{children}</div>
    </div>
  );
};

export default LessonLayout;
