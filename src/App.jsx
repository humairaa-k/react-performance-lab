import { useMemo, useState, useCallback, useRef } from 'react'; 

import { sneakers } from './data/sneaker';
import SneakerCard from './components/SneakerCard';

export default function App() {
 const [searchTerm, setSearchTerm] = useState("");
 const [sortby, setSortby] = useState("");
 const [darkMode, setDarkMode ] = useState(true);

 const appRenders = useRef(0);
 appRenders.current += 1;

 const [selectProduct, setSelectProduct ] = useState(sneakers[0])

 const filteredSneakers = useMemo(() => {
  return sneakers.filter( item => item.name.toLowerCase().includes(searchTerm.toLowerCase()))

 },[searchTerm, sortby])

 const sortedSneakers = useMemo(() => {
   const copy = [...filteredSneakers]   //sort is destructive  
  
   if (sortby === "price-asc") return copy.sort((a, b) => a.price - b.price)
   if (sortby === "price-desc") return copy.sort((a, b) => b.price - a.price)
   if (sortby === "rating") return copy.sort((a,b) => b.rating - a.rating)

  return copy;
 },[sortby, filteredSneakers])

  const totalValue = useMemo(() => {
   return filteredSneakers.reduce((total, item) => total + item.price, 0)
  },[filteredSneakers])

 const handleSelect = useCallback((sneaker) => {
  setSelectProduct(sneaker)
}, [])

 const clearFilters = useCallback(() => { 
   setSearchTerm("");
   setSortby("");
 }, []);


 return (
<div className={`min-h-screen flex ${darkMode ? 'dark bg-gray-900 text-white' : 'bg-slate-100 text-gray-900'}`}>
    
    {/* sidebar */}
    <aside className="w-64 min-h-screen p-6 bg-white dark:bg-gray-800 flex flex-col gap-6">
      <h1 className="text-2xl font-bold text-gray-900 dark:text-white">👟 SneakerVault</h1>

      <button
        onClick={() => setDarkMode(p => !p)}
        className="bg-indigo-600 text-white px-4 py-2 rounded-xl font-bold"
      >
        {darkMode ? ' Light' : 'Dark'}
      </button>

      <div className="flex flex-col gap-2 ">
        <label className="text-sm text-gray-400 uppercase tracking-widest">Search</label>
        <input
          value={searchTerm}
          onChange={e => setSearchTerm(e.target.value)}
          placeholder="Search by name..."
          className=" bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white px-4 py-2 rounded-xl outline-none"
        />
      </div>

      <div className="flex flex-col gap-2">
        <label className="text-sm text-gray-400 uppercase tracking-widest">Sort By</label>
        <select
          value={sortby}
          onChange={e => setSortby(e.target.value)}
          className="bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white px-4 py-2 rounded-xl outline-none"
        >
          <option value="">Default</option>
          <option value="price-asc">Price: Low to High</option>
          <option value="price-desc">Price: High to Low</option>
          <option value="rating">Most Rated</option>
        </select>
      </div>

      <button 
        onClick={clearFilters}
        className="w-full bg-green-400 hover:bg-green-500 text-white font-bold py-2 px-4 rounded-xl transition-opacity"
      >
       Clear Filters
      </button>

      <div className="text-xs text-gray-500 border border-dashed border-indigo-500 rounded-xl p-3">
        💡 Toggle theme — render counters should stay frozen!
      </div>
    </aside>

    {/* main content */}
    <main className="flex-1 p-8">

          {/* hero section */}
        <div className="mb-8 p-6 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl">
          <div>
            <h1 className='text-3xl font-black mb-2'> ⚡ React performance playground</h1>
            <p className="text-sm text-gray-400 mb-4">
              A styled Vite app that demonstrates <code  className="bg-white/20 px-1 rounded">React.memo</code>, <code className="bg-white/20 px-1 rounded">useMemo</code>, and{' '}
              <code  className="bg-white/20 px-1 rounded">useCallback</code> with visible render counters.
            </p>

            <span className="text-xs bg-indigo-600 text-white px-3 py-1 rounded-full font-bold">App renders: {appRenders.current}</span>

          </div>
      </div>

     {/* stat cards */}
    <div className="grid grid-cols-3 gap-4 mb-8">
      <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl p-4">      
        <p className="text-xs uppercase tracking-widest text-indigo-400 font-bold mb-1">Visible Products</p>
        <h3 classNa>{filteredSneakers.length}</h3>
      </div>
    
      <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl p-4">
        <p className="text-xs uppercase tracking-widest text-indigo-400 font-bold mb-1">Combined Price</p>
        <h3 className="text-2xl font-black">${totalValue}</h3>
      </div>
    
      <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl p-4">
        <p className="text-xs uppercase tracking-widest text-indigo-400 font-bold mb-1">Selected Item</p>
        <h3 className="text-2xl font-black">{selectProduct.name}</h3>
      </div>
    </div>


      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {sortedSneakers.map(sneaker => (
          <SneakerCard key={sneaker.id} product={sneaker} onSelect={handleSelect} />
        ))}
      </div>
    </main>

  </div>
);
}

