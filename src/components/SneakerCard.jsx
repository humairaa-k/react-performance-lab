import { memo, useRef } from 'react';

const SneakerCard = memo(function SneakerCard({ product, onSelect }) {
  const renders = useRef(0);
  renders.current += 1;

  return (
  <article className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl p-5 flex flex-col gap-4">   
      <div>
        <p className="text-xs uppercase tracking-widest text-indigo-400 font-bold">{product.brand}</p>
        <h4 className="text-lg font-bold text-gray-900 dark:text-white mt-1">
          {product.name}
        </h4>
        <p className="text-sm text-gray-500 dark:text-gray-400">{product.colorway}</p>
      </div>

      <div className="flex justify-between items-center">
        <span className="text-2xl font-black text-gray-900 dark:text-white">${product.price}</span>
        <span className="text-sm text-gray-400">⭐ {product.rating}</span>
      </div>

      <div className="flex justify-between items-center">
        <span className="text-xs bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 px-3 py-1 rounded-full">
          Renders: {renders.current}
        </span>
        <button
          onClick={() => onSelect(product)}
          className="bg-indigo-600 text-white text-sm px-4 py-2 rounded-xl font-bold hover:opacity-90"
        >
          Select
        </button>
      </div>

    </article>
  );
});

export default SneakerCard;