export default function PageIntro({
  title,
  children,
}: {
  title: string;
  children?: React.ReactNode;
}) {
  return (
    <div className='shell pt-14 pb-10 md:pt-20 md:pb-14'>
      <h1>{title}</h1>
      {children && (
        <p className='mt-5 max-w-[50ch] text-xl md:text-2xl md:leading-snug'>
          {children}
        </p>
      )}
    </div>
  );
}
