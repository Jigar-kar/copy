import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { http } from '../api/http';
import JewelryViewer from '../components/three/JewelryViewer';
import CustomizerPanel from '../components/CustomizerPanel';
import { useCustomizerStore } from '../store/customizerStore';
import { useCartStore } from '../store/cartStore';

export default function ProductPage() {
  const { slug } = useParams();
  const [product, setProduct] = useState(null);
  const customizer = useCustomizerStore();
  const addItem = useCartStore((s) => s.addItem);

  useEffect(() => {
    http.get(`/products/${slug}`).then(({ data }) => setProduct(data));
  }, [slug]);

  const startAR = async () => {
    if (!navigator.xr) return alert('WebXR not supported on this device/browser.');
    await navigator.xr.requestSession('immersive-ar', { requiredFeatures: ['local-floor'] });
    alert('AR session requested. Integrate react-three/xr for full in-scene rendering.');
  };

  if (!product) return <p>Loading...</p>;
  return (
    <div className="grid gap-6 lg:grid-cols-3">
      <div className="lg:col-span-2">
        <JewelryViewer modelUrl={product.model3dUrl || '/placeholder.glb'} />
        <button className="mt-3 rounded border border-zinc-700 px-4 py-2" onClick={startAR}>Preview in AR (WebXR)</button>
      </div>
      <CustomizerPanel
        product={product}
        onAddToCart={() =>
          addItem({
            productId: product._id,
            quantity: 1,
            customizations: {
              metalColor: customizer.metalColor,
              gemstoneColor: customizer.gemstoneColor,
              size: customizer.size,
              stoneCarat: customizer.stoneCarat,
              engraving: customizer.engraving
            }
          })
        }
      />
    </div>
  );
}
