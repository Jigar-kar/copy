import { Link } from 'react-router-dom';

const featured = [
  { name: 'Celeste Ring', slug: 'celeste-ring', image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=600' },
  { name: 'Aurora Pendant', slug: 'aurora-pendant', image: 'https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?w=600' }
];

export default function HomePage() {
  return (
    <div className="space-y-8">
      <section className="rounded-2xl bg-gradient-to-r from-zinc-900 to-zinc-800 p-10 text-center">
        <h1 className="text-5xl font-bold">Design Your Signature Jewelry in 3D</h1>
        <p className="mt-2 text-zinc-300">Luxury craftsmanship meets real-time customization and AR preview.</p>
        <Link className="mt-6 inline-block rounded bg-amber-500 px-6 py-2 font-semibold text-black" to="/product/celeste-ring">Start Customizing</Link>
      </section>
      <section className="grid gap-6 md:grid-cols-2">
        {featured.map((item) => (
          <Link key={item.slug} to={`/product/${item.slug}`} className="overflow-hidden rounded-xl border border-zinc-800">
            <img src={item.image} className="h-64 w-full object-cover" />
            <div className="p-4">{item.name}</div>
          </Link>
        ))}
      </section>
    </div>
  );
}
