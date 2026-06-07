import React from "react";

const App = () => {
  const products = [
    { id: 1, name: "Nike Air Force 1", price: "$89.99", image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600", color: "bg-blue-300", btnColor: "bg-gray-400" },
    { id: 2, name: "Nike Air Max", price: "$99.99", image: "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?w=600", color: "bg-pink-300", btnColor: "bg-yellow-400" },
    { id: 3, name: "Adidas Forum", price: "$79.99", image: "https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=600", color: "bg-purple-300", btnColor: "bg-teal-400" },
    { id: 4, name: "Puma RS-X", price: "$85.99", image: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=600", color: "bg-green-300", btnColor: "bg-yellow-400" },
    { id: 5, name: "New Balance 550", price: "$109.99", image: "https://images.unsplash.com/photo-1605348532760-6753d2c43329?w=600", color: "bg-yellow-300", btnColor: "bg-teal-400" },
    { id: 6, name: "Converse Chuck", price: "$69.99", image: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=600", color: "bg-red-300", btnColor: "bg-yellow-400" },
    { id: 7, name: "Jordan 1", price: "$149.99", image: "https://images.unsplash.com/photo-1556906781-9a412961c28c?w=600", color: "bg-cyan-300", btnColor: "bg-yellow-400" },
    { id: 8, name: "Vans Old Skool", price: "$74.99", image: "https://images.unsplash.com/photo-1543508282-6319a3e2621f?w=600", color: "bg-orange-300", btnColor: "bg-teal-400" },
    { id: 9, name: "Reebok Classic", price: "$82.99", image: "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=600", color: "bg-lime-300", btnColor: "bg-yellow-400" },
    { id: 10, name: "Asics Gel", price: "$94.99", image: "https://images.unsplash.com/photo-1514989940723-e8e51635b782?w=600", color: "bg-indigo-300", btnColor: "bg-teal-400" },
  ];

  return (
    <div
      className="min-h-screen p-10"
      style={{ background: "linear-gradient(135deg, #3b82f6 0%, #8b5cf6 55%, #a855f7 100%)" }}
    >
      <h1 className="text-5xl font-bold text-white mb-10">Products</h1>

      <div className="flex flex-wrap justify-center gap-8">
        {products.map((item) => (
          <div
            key={item.id}
            className={`${item.color} w-[240px] rounded-3xl border-[3px] border-black p-4 shadow-[6px_6px_0px_black] flex flex-col`}
          >
            <div className="relative bg-white rounded-2xl p-3 border border-gray-200">
              <span className="absolute top-2 right-2 text-lg">🤍</span>
              <img
                src={item.image}
                alt={item.name}
                className="w-full h-[150px] object-contain"
              />
            </div>

            <div className="mt-4 flex flex-col flex-1">
              <h2 className="font-black text-sm uppercase leading-tight">{item.name}</h2>
              <p className="font-bold text-base mt-1">{item.price}</p>
              <p className="text-xs mt-2 text-gray-800 flex-1">
                Premium quality sneakers for everyday wear.
              </p>
              <button className={`w-full mt-4 py-2.5 ${item.btnColor} border-2 border-black rounded-xl font-bold text-sm shadow-[3px_3px_0px_black] flex items-center justify-center gap-2`}>
                🛒 Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default App;