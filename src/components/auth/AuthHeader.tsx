interface AuthHeaderProps {
  logoText: string;
  subtitle: string;
}

export default function AuthHeader({ logoText, subtitle }: AuthHeaderProps) {
  return (
    <div className="flex flex-col items-center text-center">
      <h1 className="text-4xl font-extrabold tracking-tight text-slate-900">
        {logoText}
      </h1>
      <p className="mt-2 text-xs uppercase tracking-widest text-slate-500 font-semibold">
        {subtitle}
      </p>
    </div>
  );
}
