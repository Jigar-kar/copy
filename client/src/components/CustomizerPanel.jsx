import { useMemo } from 'react';
import { useCustomizerStore } from '../store/customizerStore';

export default function CustomizerPanel({ product, onAddToCart }) {
  const state = useCustomizerStore();

  const price = useMemo(() => {
    const metalRate = state.metalColor === 'silver' ? 12 : state.metalColor === 'rose-gold' ? 72 : 75;
    const stoneRate = 850;
    const sizeMultiplier = 1 + (state.size - 6) * 0.03;
    return ((product.basePrice + metalRate * product.metalWeightGrams + stoneRate * state.stoneCarat) * sizeMultiplier).toFixed(2);
  }, [product, state]);

  return (
    <div className="space-y-3 rounded-xl border border-zinc-700 p-4">
      <h3 className="text-lg font-semibold">Customize</h3>
      <select className="w-full rounded bg-zinc-800 p-2" value={state.metalColor} onChange={(e) => state.setField('metalColor', e.target.value)}>
        <option value="gold">Gold</option><option value="rose-gold">Rose Gold</option><option value="silver">Silver</option>
      </select>
      <input className="w-full" type="color" value={state.gemstoneColor} onChange={(e) => state.setField('gemstoneColor', e.target.value)} />
      <input className="w-full" type="range" min="4" max="10" value={state.size} onChange={(e) => state.setField('size', Number(e.target.value))} />
      <input className="w-full" type="range" min="0.2" max="2" step="0.1" value={state.stoneCarat} onChange={(e) => state.setField('stoneCarat', Number(e.target.value))} />
      <input className="w-full rounded bg-zinc-800 p-2" placeholder="Engraving text" maxLength={25} value={state.engraving} onChange={(e) => state.setField('engraving', e.target.value)} />
      <p className="text-xl">${price}</p>
      <button className="w-full rounded bg-amber-500 p-2 font-semibold text-black" onClick={onAddToCart}>Save to cart</button>
    </div>
  );
}
