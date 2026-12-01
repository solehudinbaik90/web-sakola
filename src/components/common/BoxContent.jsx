/** Kotak berjudul (sidebar, "... Lainnya", dsb.). */
export default function BoxContent({ title, as: Heading = 'h2', className = '', id, children }) {
  return (
    <div id={id} className={`box-content ${className}`.trim()}>
      {title ? (
        <div className="_title">
          <Heading>{title}</Heading>
        </div>
      ) : null}
      {children}
    </div>
  );
}
