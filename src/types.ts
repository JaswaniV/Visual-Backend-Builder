export type FieldType = 'String' | 'Integer' | 'Long' | 'Boolean' | 'Date' | 'Double';

export interface Field {
  id: string;
  name: string;
  type: FieldType;
}

export interface EntityData {
  name: string;
  fields: Field[];
}
