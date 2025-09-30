export type Shape = 'circle' | 'square' | 'blob';
export type Color = 'blue' | 'pink' | 'green';
export type Face = 'happy' | 'sad' | 'surprised';

export type Accessories = {
  hat?: boolean;
  glasses?: boolean;
};

export type Character = {
  id?: string;
  shape: Shape;
  color: Color;
  face: Face;
  mood?: string;
  skill?: string;
  likes?: number;
  accessories?: Accessories;
};
