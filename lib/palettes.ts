export type Swatch = { hex: string; name: string };

export type Palette = {
  id: 'A' | 'B' | 'C' | 'D';
  name: string;
  note: string;
  background: string; // CSS background (may be a gradient)
  ink: string; // primary type
  soft: string; // secondary type
  accent: string; // gold / accent
  hair: string; // rule colour
  swatches: Swatch[];
};

export const palettes: Palette[] = [
  {
    id: 'A',
    name: 'Noir & Or',
    note: 'Near-neutral black with a vertical gradient. Red appears only in the pieces.',
    background: 'linear-gradient(180deg, #0D0D0E 0%, #1B1B1E 45%, #0F0F10 100%)',
    ink: '#F4F2EF',
    soft: 'rgba(244,242,239,0.58)',
    accent: '#E1AB61',
    hair: 'rgba(225,171,97,0.28)',
    swatches: [
      { hex: '#0D0D0E', name: 'Ink' },
      { hex: '#1B1B1E', name: 'Graphite' },
      { hex: '#6E6A64', name: 'Stone' },
      { hex: '#F4F2EF', name: 'Chalk' },
      { hex: '#E1AB61', name: 'Gold' },
    ],
  },
  {
    id: 'B',
    name: 'Champagne',
    note: 'Warm cream and pale sand, low contrast. Lightest of the four.',
    background: 'linear-gradient(180deg, #F7EFE4 0%, #EFE3D3 60%, #E7D8C4 100%)',
    ink: '#2A2320',
    soft: 'rgba(42,35,32,0.6)',
    accent: '#A9814A',
    hair: 'rgba(42,35,32,0.16)',
    swatches: [
      { hex: '#F7EFE4', name: 'Cream' },
      { hex: '#EFE3D3', name: 'Sand' },
      { hex: '#D9C3A5', name: 'Almond' },
      { hex: '#A9814A', name: 'Antique gold' },
      { hex: '#2A2320', name: 'Espresso' },
    ],
  },
  {
    id: 'C',
    name: 'Slate & Ember',
    note: 'Cool slate grey with a single warm ember accent. Coolest of the four.',
    background: 'linear-gradient(180deg, #14181B 0%, #222A2F 55%, #111518 100%)',
    ink: '#EDEBE7',
    soft: 'rgba(237,235,231,0.56)',
    accent: '#C4622D',
    hair: 'rgba(196,98,45,0.32)',
    swatches: [
      { hex: '#14181B', name: 'Slate black' },
      { hex: '#222A2F', name: 'Deep slate' },
      { hex: '#5D6B73', name: 'Blue grey' },
      { hex: '#EDEBE7', name: 'Bone' },
      { hex: '#C4622D', name: 'Ember' },
    ],
  },
  {
    id: 'D',
    name: 'Oxblood',
    note: 'Red carried by the ground itself, as a gradient into black, with bone and old gold.',
    background: 'linear-gradient(180deg, #120203 0%, #3A0A0C 55%, #170304 100%)',
    ink: '#F0E7D8',
    soft: 'rgba(240,231,216,0.62)',
    accent: '#C98F4B',
    hair: 'rgba(201,143,75,0.3)',
    swatches: [
      { hex: '#120203', name: 'Near black' },
      { hex: '#3A0A0C', name: 'Oxblood' },
      { hex: '#6B2A22', name: 'Dried red' },
      { hex: '#F0E7D8', name: 'Bone' },
      { hex: '#C98F4B', name: 'Old gold' },
    ],
  },
];

export function paletteById(id: string): Palette | undefined {
  return palettes.find((p) => p.id === id.toUpperCase());
}
