import type { ReactNode } from "react";

export function DocumentMasthead({ marker, title, description }: {
  marker: ReactNode;
  title: string;
  description: string;
}) {
  return (
    <header className="document-masthead">
      <div className="document-marker">{marker}</div>
      <div className="document-heading">
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
    </header>
  );
}
