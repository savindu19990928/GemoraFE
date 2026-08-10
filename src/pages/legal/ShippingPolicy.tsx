import React from 'react';
import { LegalDocumentView } from '../../components/LegalDocumentView';
import { SHIPPING_POLICY } from '../../data/legal';

export function ShippingPolicy() {
  return <LegalDocumentView document={SHIPPING_POLICY} />;
}