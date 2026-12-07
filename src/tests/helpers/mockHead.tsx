import type { ReactNode } from 'react';

/**
 * Stand-in for next/head in tests. It renders its children in place; React
 * hoists <title>, <meta> and <link> into document.head, so tests can assert
 * on document.title and document.head directly.
 */
const MockHead = ({ children }: { children?: ReactNode }) => <>{children}</>;

export default MockHead;
