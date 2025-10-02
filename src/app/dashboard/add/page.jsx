'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function AddPropertyPage() {
  const router = useRouter();

  const [form, setForm] = useState({
    title: '',
    description: '',
    price: '',
    location: '',
    type: 'house',
    listedBy: '', 
  });

  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleImageChange = (e) => {
    setImages([...e.target.files]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    const formData = new FormData();

    for (let key in form) {
      formData.append(key, form[key]);
    }

    images.forEach((image) => {
      formData.append('images', image);
    });

    const res = await fetch('/api/properties/uploads', {
      method: 'POST',
      body: formData,
      credentials: 'include',
    });

    const data = await res.json();

    if (!res.ok) {
      setError(data.message || 'Something went wrong');
      setLoading(false);
      return;
    }

    router.push('/dashboard');
  };

  return (
    <div className="max-w-2xl mx-auto py-10 px-4">
      <h1 className="text-3xl font-bold mb-6 text-center">Add New Property</h1>
      {error && <p className="text-red-500">{error}</p>}
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          name="title"
          placeholder="Title"
          onChange={handleChange}
          className="w-full pl-[15px] py-3 border border-[#a4a7b74d] rounded-[5px] outline-none focus:border-[#0a74dc] text-black dark:text-white bg-white dark:bg-gray-900"
          required
        />
        <textarea
          name="description"
          placeholder="Description"
          onChange={handleChange}
          className="w-full pl-[15px] py-3 border border-[#a4a7b74d] rounded-[5px] outline-none focus:border-[#0a74dc] text-black dark:text-white bg-white dark:bg-gray-900"
          required
        ></textarea>
        <input
          type="number"
          name="price"
          placeholder="Price"
          onChange={handleChange}
          className="w-full pl-[15px] py-3 border border-[#a4a7b74d] rounded-[5px] outline-none focus:border-[#0a74dc] text-black dark:text-white bg-white dark:bg-gray-900"
          required
        />
        <input
          type="text"
          name="location"
          placeholder="Location"
          onChange={handleChange}
          className="w-full pl-[15px] py-3 border border-[#a4a7b74d] rounded-[5px] outline-none focus:border-[#0a74dc] text-black dark:text-white bg-white dark:bg-gray-900"
          required
        />
        <select
          name="type"
          value={form.type}
          onChange={handleChange}
          className="w-full pl-[15px] py-3 border border-[#a4a7b74d] rounded-[5px] outline-none focus:border-[#0a74dc] text-black dark:text-white bg-white dark:bg-gray-900"
        >
          <option value="house">House</option>
          <option value="apartment">Apartment</option>
          <option value="land">Land</option>
        </select>
        <input
          type="file"
          multiple
          accept="image/*"
          onChange={handleImageChange}
          className="w-full"
        />
        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded items-center"
          disabled={loading}
        >
          {loading ? 'Uploading...' : 'Add Property'}
        </button>
      </form>
    </div>
  );
}
