export interface ToolMetadata {
  slug: string;
  name: string;
  description: string;
  category: 'Finance' | 'Security' | 'Dev Tools' | 'Utilities' | 'Everyday';
  icon: string;
}

export interface Tool {
  metadata: ToolMetadata;
  component: React.ComponentType<Record<string, never>>;
}
