import { useEffect, useState } from 'react';
import { SingleSelect, SingleSelectOption } from '@strapi/design-system';

type Props = {
  document: any;
  possibleValues: string[];
}

export function SelectAssetStatus({ document, possibleValues }: Props) {
  const [value, setValue] = useState<string>(document.assetStatus);

  async function updateDocument(newStatus: string) {
    setValue(newStatus);

    const resp = await fetch(`/api/asset/${document.documentId}/asset-status`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ assetStatus: newStatus }),
    });

    if (!resp.ok) {
      setValue(value);
      throw new Error('Request failed');
    }
  }

  return (
    <SingleSelect value={value} onChange={(v) => updateDocument(v as string)}>
      {possibleValues.map((value: string) => (
        <SingleSelectOption key={value} value={value}>{value}</SingleSelectOption>
      ))}
    </SingleSelect>
  );
}
