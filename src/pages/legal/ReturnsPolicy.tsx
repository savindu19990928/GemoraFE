import React from 'react';
import { LegalDocumentView } from '../../components/LegalDocumentView';
import { RETURNS_POLICY } from '../../data/legal';

export function ReturnsPolicy() {
  return <LegalDocumentView document={RETURNS_POLICY} />;
}