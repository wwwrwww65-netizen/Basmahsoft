import {
  Calculator,
  Code2,
  Globe,
  Layers,
  ScanBarcode,
  Server,
  ShoppingBag,
  Smartphone,
  Workflow,
} from 'lucide-react';

const ICONS = {
  Code2,
  Calculator,
  ScanBarcode,
  Smartphone,
  ShoppingBag,
  Globe,
  Server,
  Workflow,
  Layers,
} as const;

export function ServiceIcon({
  name,
  className = 'w-5 h-5',
}: {
  name?: string;
  className?: string;
}) {
  const Icon = (name && ICONS[name as keyof typeof ICONS]) || Layers;
  return <Icon className={className} aria-hidden="true" />;
}
