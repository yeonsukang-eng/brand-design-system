export interface ColorToken {
  id: string;
  name: string;
  hex: string;
  category: "primary" | "secondary" | "accent" | "neutral" | "semantic";
}

export interface TypographyToken {
  id: string;
  name: string;
  fontFamily: string;
  fontSize: string;
  fontWeight: string;
  lineHeight: string;
}

export interface SpacingToken {
  id: string;
  name: string;
  value: string;
}

export interface IconToken {
  id: string;
  name: string;
  category: "general" | "action" | "file" | "data" | "user" | "social";
  variants: ("line" | "fill")[];
  size: string;
  figmaNodeId?: string;
}

export interface ElevationToken {
  id: string;
  name: string;
  x: string;
  y: string;
  blur: string;
  color: string;
  opacity: string;
  stroke?: string;
  borderRadius?: string;
}

/**
 * Semantic token — the Light/Dark layer that sits on top of the raw palette.
 * `light` / `dark` hold the *name* of a ColorToken (not a hex), mirroring the
 * Figma "Theme" variable collection where every mode resolves to a Primitive.
 */
export interface SemanticToken {
  id: string;
  name: string;
  group: "surface" | "text" | "border" | "action" | "accent" | "status" | "diff" | "data";
  light: string;
  dark: string;
  usage: string;
}

export interface ComponentToken {
  id: string;
  name: string;
  category: string;
  description: string;
  variants: string[];
}

export interface BrandSystem {
  id: string;
  name: string;
  description: string;
  logoUrl?: string;
  figmaFileKey?: string;
  colors: ColorToken[];
  /** Light/Dark semantic layer. Mirrors the Figma "Theme" collection. */
  semantic?: SemanticToken[];
  typography: TypographyToken[];
  spacing: SpacingToken[];
  icons: IconToken[];
  elevations: ElevationToken[];
  components: ComponentToken[];
  createdAt: string;
  updatedAt: string;
}
