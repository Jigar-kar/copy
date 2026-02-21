const METAL_RATE_PER_GRAM = {
  gold: 75,
  'rose-gold': 72,
  silver: 12
};

const STONE_RATE_PER_CARAT = {
  white: 850,
  blue: 900,
  pink: 920,
  green: 880
};

export const calculateCustomizedPrice = ({ basePrice, metalWeightGrams, stoneBaseCarat, customizations }) => {
  const metalRate = METAL_RATE_PER_GRAM[customizations.metalColor] || METAL_RATE_PER_GRAM.gold;
  const stoneRate = STONE_RATE_PER_CARAT[customizations.gemstoneColor] || STONE_RATE_PER_CARAT.white;
  const stoneCarat = customizations.stoneCarat || stoneBaseCarat || 0.5;
  const engravingFee = customizations.engraving ? Math.min(customizations.engraving.length * 2, 50) : 0;
  const sizeMultiplier = 1 + ((customizations.size || 6) - 6) * 0.03;

  const materialCost = metalRate * metalWeightGrams + stoneRate * stoneCarat;
  return Number(((basePrice + materialCost + engravingFee) * sizeMultiplier).toFixed(2));
};
