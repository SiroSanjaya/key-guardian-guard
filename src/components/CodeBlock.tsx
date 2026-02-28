interface CodeBlockProps {
  code: string;
  language?: string;
  title?: string;
}

const CodeBlock = ({ code, language = "rust", title }: CodeBlockProps) => {
  return (
    <div className="my-4">
      {title && (
        <div className="flex items-center gap-2 px-4 py-2 bg-secondary rounded-t-lg border border-b-0 border-border">
          <span className="font-mono text-xs text-primary">{language}</span>
          <span className="text-xs text-muted-foreground">— {title}</span>
        </div>
      )}
      <pre className={`code-block p-4 ${title ? 'rounded-t-none' : ''}`}>
        <code className="text-secondary-foreground">{code}</code>
      </pre>
    </div>
  );
};

export default CodeBlock;
