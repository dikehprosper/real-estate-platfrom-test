'use client';

import { useAuth } from '@/context/AuthContext';
import { useState } from 'react';
import Link from 'next/link';

export default function HomePage() {
  const { user, properties, loading } = useAuth();
  const [searchValue, setSearchValue] = useState('');
  const [filterBy, setFilterBy] = useState('title');

  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [propertyType, setPropertyType] = useState('all'); 
  const [sortBy, setSortBy] = useState('newest'); 

  const avatars = {
    mary: 'https://i.pravatar.cc/150?img=5',
    john: 'https://i.pravatar.cc/150?img=15',
    peter: 'https://i.pravatar.cc/150?img=25',
  };

  if (loading) {
    return (
       <div className="flex flex-col items-center justify-center py-50 ">
      <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-blue-600 dark:border-blue-400"></div>
      <p className="mt-4 text-lg text-gray-700 dark:text-gray-300">
        Loading properties...
      </p>
    </div>
    );
  }


  const filteredProperties = properties
    .filter((property) => {
      if (searchValue) {
        const value = searchValue.toLowerCase();
        if (filterBy === 'title' && !property.title.toLowerCase().includes(value)) return false;
        if (filterBy === 'location' && !property.location.toLowerCase().includes(value)) return false;
        if (filterBy === 'price' && !property.price.toString().includes(value)) return false;
        if (filterBy === 'type' && !property.type.toLowerCase().includes(value)) return false;
      }


      const price = Number(property.price);
      if (minPrice && price < Number(minPrice)) return false;
      if (maxPrice && price > Number(maxPrice)) return false;

 
      if (propertyType !== 'all' && property.type !== propertyType) return false;

      return true;
    })
    .sort((a, b) => {
      if (sortBy === 'newest') return new Date(b.createdAt) - new Date(a.createdAt);
      if (sortBy === 'lowest') return a.price - b.price;
      if (sortBy === 'highest') return b.price - a.price;
      return 0;
    });

  return (
    <main className="max-w-6xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold mb-4 text-black dark:text-white">
        Browse Properties
      </h1>

      {user && (
        <p className="mb-6 text-lg text-gray-800 dark:text-gray-200">
          Welcome back, <strong>{user.name}</strong>!
        </p>
      )}

      <div className="flex flex-col md:flex-row md:items-center mb-4 gap-4">
        <input
          type="text"
          placeholder={`Search by ${filterBy}`}
          value={searchValue}
          onChange={(e) => setSearchValue(e.target.value)}
          className="border p-2 rounded w-full md:w-1/2 w-full pl-[15px] py-2 border border-[#a4a7b74d] rounded-[5px] outline-none focus:border-[#0a74dc] text-black dark:text-white bg-white dark:bg-gray-900"
        />
        <select
          value={filterBy}
          onChange={(e) => setFilterBy(e.target.value)}
          className="border p-2 rounded w-full md:w-1/4 w-full pl-[15px] py-2 border border-[#a4a7b74d] rounded-[5px] outline-none focus:border-[#0a74dc] text-black dark:text-white bg-white dark:bg-gray-900"
        >
          <option value="title">Name</option>
          <option value="location">Location</option>
          <option value="price">Price</option>
          <option value="type">Type</option>
        </select>
      </div>


      <div className="flex flex-col md:flex-row md:items-center mb-4 gap-4 w-full pl-[15px] py-2 border border-[#a4a7b74d] rounded-[5px] outline-none focus:border-[#0a74dc] text-black dark:text-white bg-white dark:bg-gray-900">
        <input
          type="number"
          placeholder="Min Price"
          value={minPrice}
          onChange={(e) => setMinPrice(e.target.value)}
          className="border p-2 rounded w-full md:w-1/4 w-full pl-[15px] py-2 border border-[#a4a7b74d] rounded-[5px] outline-none focus:border-[#0a74dc] text-black dark:text-white bg-white dark:bg-gray-900"
        />
        <input
          type="number"
          placeholder="Max Price"
          value={maxPrice}
          onChange={(e) => setMaxPrice(e.target.value)}
          className="border p-2 rounded w-full md:w-1/4 w-full pl-[15px] py-2 border border-[#a4a7b74d] rounded-[5px] outline-none focus:border-[#0a74dc] text-black dark:text-white bg-white dark:bg-gray-900"
        />
        <select
          value={propertyType}
          onChange={(e) => setPropertyType(e.target.value)}
          className="border p-2 rounded w-full md:w-1/4 w-full pl-[15px] py-2 border border-[#a4a7b74d] rounded-[5px] outline-none focus:border-[#0a74dc] text-black dark:text-white bg-white dark:bg-gray-900"
        >
          <option value="all">All Types</option>
          <option value="house">House</option>
          <option value="apartment">Apartment</option>
          <option value="land">Land</option>
        </select>
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="border p-2 rounded w-full md:w-1/4 w-full pl-[15px] py-2 border border-[#a4a7b74d] rounded-[5px] outline-none focus:border-[#0a74dc] text-black dark:text-white bg-white dark:bg-gray-900"
        >
          <option value="newest">Newest</option>
          <option value="lowest">Lowest Price</option>
          <option value="highest">Highest Price</option>
        </select>
      </div>

      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProperties.length === 0 ? (
          <p className="col-span-full text-center text-gray-700 dark:text-gray-300">
            No properties found.
          </p>
        ) : (
          filteredProperties.map((property) => (
             <Link key={property._id} href={`/properties/${property._id}`} className="block">
            <div
              key={property._id}
              className="border border-gray-200 dark:border-gray-700 rounded shadow p-4 bg-white dark:bg-gray-800 text-black dark:text-white"
            >
              <div className="flex items-center mb-4">
                <img
                  src={avatars[property.listedByName?.toLowerCase()] || 'https://i.pravatar.cc/150?img=1'}
                  alt={property.listedByName}
                  className="w-10 h-10 rounded-full mr-3"
                />
                <p className="text-sm text-gray-700 dark:text-gray-300">
                  Listed by <strong>{property.listedByName || 'Anonymous'}</strong>
                </p>
              </div>

              <img
                src={`/uploads/${property.images[0]}`}
                alt={property.title}
                className="w-full h-48 object-cover rounded mb-4"
              />
              <h2 className="text-xl font-semibold mb-1">{property.title}</h2>
              <p className="text-gray-600 dark:text-gray-400 mb-2">{property.location}</p>
              <p className="font-bold text-lg text-blue-600 dark:text-blue-600">
                ₦{property.price.toLocaleString()}
              </p>
              <p className="text-sm mt-2 text-gray-700 dark:text-gray-300">{property.description}</p>
              <p className="text-sm mt-1 text-gray-500 dark:text-gray-400">Type: {property.type}</p>
            </div>
            </Link>
          ))
        )}
      </div>
    </main>
  );
}
