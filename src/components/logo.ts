/**
 * The official NetBird brand mark, drawn once for every place it appears: the
 * header and the docs layout (Logo.astro) and the social cards (og/_card.ts).
 * Geometry and palette come from netbird.io's own icon asset.
 */
export const logo = {
  /** The drawing's box; callers size it by height and keep the ratio. */
  width: 41,
  height: 30,
  paths: [
    {
      d: "M28.5735 0C23.7203 0.445248 21.3049 3.23918 20.3921 4.65284L6.21094 29.2194H23.3196L40.1945 0H28.5735Z",
      fill: "#F68330",
    },
    {
      d: "M23.331 29.2198L0 4.47517C0 4.47517 26.381 -2.6154 28.9523 19.5023L23.331 29.2198Z",
      fill: "#F68330",
    },
    {
      d: "M19.8683 5.56728L12.7109 17.9674L23.319 29.2211L28.9402 19.4813C28.0497 11.8787 24.343 7.72674 19.8683 5.55615",
      fill: "#F35E32",
    },
  ],
};
