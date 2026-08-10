import React from 'react';
import { LegalDocumentView } from '../../components/LegalDocumentView';
import { TERMS_OF_SERVICE } from '../../data/legal';

export function TermsOfService() {
  return <LegalDocumentView document={TERMS_OF_SERVICE} />;
}