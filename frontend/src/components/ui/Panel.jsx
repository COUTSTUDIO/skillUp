export default function Panel({ as: Tag = 'section', className = '', children, ...rest }) {
  return (
    <Tag className={`rounded-lg border border-border bg-background p-5 ${className}`} {...rest}>
      {children}
    </Tag>
  );
}
