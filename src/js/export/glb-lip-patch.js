/**
 * Backward-compatible re-exports. Prefer importing from ./glb-patch.js.
 */
export {
  lipTextureToPngBytes,
  normalizeMaterialName,
  packGlb,
  parseGlb,
  patchLipOntoGlb,
  patchMaterialColorsOntoGlb,
  patchTexturesOntoGlb,
  repairEyeImagesFromPristine,
  stripLipPaintFromGlb,
  textureToPngBytes,
} from "./glb-patch.js";
