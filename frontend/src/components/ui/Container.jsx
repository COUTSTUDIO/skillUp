/**
 * Container — horizontal rhythm for the whole site.
 * Width and gutter come from design tokens, so page width is changed once.
 */
export default function Container({ as: Tag = 'div', className = '', children }) {
  return (
    <Tag className={`mx-auto w-full max-w-container px-gutter sm:px-8 lg:px-12 ${className}`}>
      {children}
    </Tag>
  );
}
