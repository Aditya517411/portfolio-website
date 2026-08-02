'use client';

import { notFound } from 'next/navigation';
import GenericCrudManager from '@/components/admin/GenericCrudManager';
import { RESOURCE_CONFIG } from '../resourceConfig';

export default function GenericResourcePage({ params }: { params: { resource: string } }) {
  const config = RESOURCE_CONFIG[params.resource];
  if (!config) notFound();

  return (
    <GenericCrudManager
      title={config.title}
      basePath={config.basePath}
      fields={config.fields}
      sortLabel={config.sortLabel}
    />
  );
}
