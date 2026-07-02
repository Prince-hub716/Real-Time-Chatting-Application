const generateDiceBearAvatar = (style, seed) => {
  const encodedSeed = encodeURIComponent(seed);

  return `https://api.dicebear.com/10.x/${style}/svg?seed=${encodedSeed}&backgroundColor=b6e3f4,c0aede,ffd5dc,ffdfbf,d1d4f9`;
};

export const generateAvatar = () => {
  const styles = [
    "avataaars",
    "bottts",
    "pixel-art",
    "lorelei",
    "notionists",
    "fun-emoji",
  ];

  return styles.map((style) =>
    generateDiceBearAvatar(style, `${style}-${Date.now()}-${Math.random()}`)
  );
};
