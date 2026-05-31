import { supabase } from "@/lib/supabase";

export default async function Home() {
  const { data: categories, error: catError } = await supabase
    .from("categories")
    .select("*");

  const { data: products, error: prodError } = await supabase
    .from("products")
    .select("*");

  if (catError) console.error("Category Error:", catError);
  if (prodError) console.error("Product Error:", prodError);

  console.log("Products:", products);
  console.log("SUPABASE URL:", process.env.NEXT_PUBLIC_SUPABASE_URL);
  console.log("PRODUCTS:", products);

  return (
    <main className="min-h-screen bg-white">

      {/* HEADER */}
      <header className="border-b">
        <div className="mx-auto max-w-7xl px-6 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold">
            Rashu Shreelaxmi Traders
          </h1>

          <nav className="flex gap-6 text-sm">
            <a href="#">Home</a>
            <a href="#">Shop</a>
            <a href="#">About</a>
            <a href="#">Contact</a>
          </nav>
        </div>
      </header>

      {/* HERO */}
      <section className="bg-gray-100">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <h2 className="text-5xl font-bold mb-4">
            Household Essentials & Baby Care
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl">
            Diapers, shampoo, detergents, soaps and daily household essentials.
          </p>
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="mx-auto max-w-7xl px-6 py-16">
        <h3 className="text-3xl font-bold mb-8">Categories</h3>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {categories?.map((cat) => (
            <div
              key={cat.id}
              className="border rounded-xl p-6 text-center font-medium"
            >
              {cat.name}
            </div>
          ))}
        </div>
      </section>

      {/* PRODUCTS */}
      <section className="mx-auto max-w-7xl px-6 py-16">
        <h3 className="text-3xl font-bold mb-8">Products</h3>

        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6">
          {products?.map((product) => (
            <div
              key={product.id}
              className="border rounded-xl p-4 hover:shadow-md transition"
            >

              {/* IMAGE (FIXED) */}
              {product.image_url?.trim() ? (
                <img
                  src={product.image_url}
                  alt={product.name}
                  className="h-40 w-full object-cover rounded-lg mb-4"
                />
              ) : (
                <div className="h-40 bg-gray-100 rounded-lg mb-4 flex items-center justify-center text-gray-400 text-sm">
                  No Image
                </div>
              )}

              {/* NAME */}
              <h4 className="font-semibold text-lg">
                {product.name}
              </h4>

              {/* PRICE */}
              <p className="text-gray-700 mt-1">
                Rs. {Number(product.price).toLocaleString()}
              </p>

              {/* STOCK */}
              <p className="text-sm text-gray-500 mt-1">
                Stock: {product.stock ?? 0}
              </p>

              {/* BUTTON */}
              <button className="mt-4 w-full border rounded-lg py-2 hover:bg-black hover:text-white transition">
                Add to Cart
              </button>
            </div>
          ))}
        </div>
      </section>

    </main>
  );
}