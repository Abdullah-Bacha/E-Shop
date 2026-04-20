import { useEffect, useState } from "react";
import ProductCard from "../features/products/components/ProductCard";
import { FaSearch } from "react-icons/fa"; // Search icon ke liye

export default function Shop() {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchTerm, setSearchTerm] = useState(""); // Search state
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [prodRes, catRes] = await Promise.all([
          fetch(`${import.meta.env.VITE_API_BASE_URL}/products`),
          fetch(`${import.meta.env.VITE_API_BASE_URL}/products/categories`)
        ]);
        const prodData = await prodRes.json();
        const catData = await catRes.json();

        setProducts(prodData);
        setFilteredProducts(prodData);
        setCategories(catData);
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  // Combined Filter Logic: Category + Search
  useEffect(() => {
    let result = products;

    // 1. Category Filter
    if (selectedCategory !== "all") {
      result = result.filter((p) => p.category === selectedCategory);
    }

    // 2. Search Filter
    if (searchTerm.trim() !== "") {
      result = result.filter((p) =>
        p.title.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    setFilteredProducts(result);
  }, [selectedCategory, searchTerm, products]);

  return (
    <div className="max-w-7xl mx-auto px-4 py-1 grow">
      {/* Header & Search Section */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between mb-10 gap-6">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Shop Products</h1>
          <p className="text-gray-400 text-sm">Explore our latest collection</p>
        </div>

        <div className="flex flex-col md:flex-row gap-4 w-full lg:w-auto">
          {/* Professional Search Bar */}
          <div className="relative flex-grow md:w-80">
            <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-500">
              <FaSearch />
            </span>
            <input
              type="text"
              placeholder="Search products..."
              className="w-full bg-gray-900 border border-gray-700 text-white text-sm rounded-xl py-3 pl-10 pr-4 focus:ring-2 focus:ring-blue-600 focus:outline-none transition-all"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          {/* Category Filters */}
          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
            <button
              onClick={() => setSelectedCategory("all")}
              className={`btn btn-sm rounded-xl px-5 normal-case transition-all ${
                selectedCategory === "all" ? 'btn-primary' : 'bg-gray-800 text-gray-400 border-none hover:bg-gray-700'
              }`}
            >
              All
            </button>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`btn btn-sm rounded-xl px-4 capitalize normal-case transition-all ${
                  selectedCategory === cat ? 'btn-primary' : 'bg-gray-800 text-gray-400 border-none hover:bg-gray-700'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {loading ? (
        <div className="flex flex-col items-center justify-center min-h-[400px]">
          <div className="w-12 h-12 border-4 border-gray-700 border-t-blue-600 rounded-full animate-spin"></div>
          <p className="mt-4 text-gray-500 font-medium">Loading store...</p>
        </div>
      ) : (
        <>
          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {filteredProducts.map((item) => (
                <ProductCard key={item.id} product={item} />
              ))}
            </div>
          ) : (
            <div className="text-center py-20 text-gray-500">
              <p className="text-xl">No products found matching "{searchTerm}"</p>
              <button 
                onClick={() => {setSearchTerm(""); setSelectedCategory("all");}}
                className="mt-4 text-blue-500 hover:underline"
              >
                Clear all filters
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}