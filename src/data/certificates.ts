export interface CertificateRecord {
  readonly id: string;
  readonly title: string;
  readonly badgeLabel: string;
  readonly identifierLabel: string;
  readonly identifierValue: string;
  readonly validityText: string;
  readonly summary: string;
  readonly pdfPath: string;
  readonly actionLabel: string;
  readonly verificationNote?: string;
}

export const CERTIFICATES: readonly CertificateRecord[] = [
  {
    id: 'fssai',
    title: 'FSSAI State License',
    badgeLabel: 'Food Safety Registration',
    identifierLabel: 'License No.',
    identifierValue: '10426030000074',
    validityText: 'Issued 16-05-2026 • Valid till 15-05-2027',
    summary:
      'Form C State License issued under the Food Safety and Standards Act, 2006 (Government of Bihar) for Category 13 — Foodstuffs intended for particular nutritional uses.',
    pdfPath: '/certificates/fssai-license.pdf',
    actionLabel: 'View FSSAI Certificate (PDF)',
    verificationNote:
      'Document check: Issued in the name of Poonam Singh under Kind of Business "Trade/Retail - Retailer" (Page 5 annexure lists PIN 823107 vs 821307 on Page 1; trade name Ananya Greein Foods is not printed on Form C).',
  },
  {
    id: 'nabl',
    title: 'NABL Accredited Lab Report',
    badgeLabel: 'Laboratory Testing',
    identifierLabel: 'ULR Code',
    identifierValue: 'TC5503 26 0 00053628 F',
    validityText: 'Issue Date: 09-06-2026 • FARE LABS (TC-5503)',
    summary:
      'Analysis report covering ash, moisture, heavy metals (lead, copper, arsenic, tin, cadmium, mercury), and microbiological parameters.',
    pdfPath: '/certificates/nabl-lab-report.pdf',
    actionLabel: 'View Lab Report (PDF)',
    verificationNote:
      'Document check: Report J.O. No. FL/FA/04062026-007 is issued to "Aurum Green Agro LLP, Ward No 13, Keota Dalsingsarai, Samastipur, 848114" for sample "Moringa" (1X524g Polypack) — not Ananya Greein Foods / Doctor Greens Moringa Tablets. Client to confirm and provide a batch report in the brand/entity name.',
  },
  {
    id: 'gst',
    title: 'GST Registration Certificate',
    badgeLabel: 'Tax Compliance',
    identifierLabel: 'GSTIN',
    identifierValue: '10EFSPS6537H1Z0',
    validityText: 'Form GST REG-06 • Effective from 23-04-2026',
    summary:
      'Government of India GST registration confirming Proprietorship entity Poonam Singh, trade name Ananya Greein Foods, Dehri, Rohtas, Bihar – 821307.',
    pdfPath: '/certificates/gst-certificate.pdf',
    actionLabel: 'View GST Certificate (PDF)',
  },
];
