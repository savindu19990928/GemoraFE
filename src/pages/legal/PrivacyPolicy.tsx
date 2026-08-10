import React from 'react';
import { LegalDocumentView } from '../../components/LegalDocumentView';
import { PRIVACY_POLICY } from '../../data/legal';

export function PrivacyPolicy() {
  return <LegalDocumentView document={PRIVACY_POLICY} />;
}