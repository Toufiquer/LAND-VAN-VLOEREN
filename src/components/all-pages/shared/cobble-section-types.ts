export interface CobbleTextField {
  id: string;
  label: string;
  value: string;
}

export interface CobbleImageField {
  id: string;
  label: string;
  src: string;
  alt: string;
}

export interface CobbleLinkField {
  id: string;
  label: string;
  href: string;
}

export interface CobbleStyleField {
  id: string;
  label: string;
  value: string;
}

export interface CobbleSectionData {
  pageUid: string;
  pageName: string;
  sectionUid: string;
  styles: string;
  html: string;
  textFields: CobbleTextField[];
  imageFields: CobbleImageField[];
  linkFields: CobbleLinkField[];
  styleFields: CobbleStyleField[];
}

export interface CobbleSectionProps<TData extends CobbleSectionData = CobbleSectionData> {
  data?: TData | string;
}
