export default function BreadCrumb({ arrayOfText, separator }) {
  const maxLength = arrayOfText.length;
  return (
    <>
      {arrayOfText.map((txt, index) => {
        const isLast = index === maxLength - 1;
        const isFirst = index === 0;
        const colorClass = isFirst
          ? 'text-white'
          : isLast
            ? 'text-brand-400'
            : 'text-content-muted';

        return (
          <div key={`${txt}-${index}`}>
            <span className={`${colorClass} font-bold`}>{txt} </span>
            {!isLast && (
              <span className="text-surface-border font-bold">{separator}</span>
            )}
          </div>
        );
      })}
    </>
  );
}
