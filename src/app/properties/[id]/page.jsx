'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import PropertyCardDetails from '@/components/propertyCardDetails';

export default function PropertyDetailsPage() {
  const { id } = useParams();
  const router = useRouter();
  const { user } = useAuth();

  const [property, setProperty] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchProperty = async () => {
      setLoading(true);
      try {
        const res = await fetch(`/api/properties/${id}`);
        const data = await res.json();
        if (!res.ok) {
          setError(data.message || 'Property not found');
        } else {
          setProperty(data.property);
        }
      } catch (err) {
        setError('Failed to fetch property');
      } finally {
        setLoading(false);
      }
    };

    fetchProperty();
  }, [id]);

  if (loading) {
    return (
       <div className="flex flex-col items-center justify-center py-50 ">
      <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-blue-600 dark:border-blue-400"></div>
      <p className="mt-4 text-lg text-gray-700 dark:text-gray-300">
        Loading property...
      </p>
    </div>
    );
  }
  if (error) return <p className="text-center py-10 text-red-500">{error}</p>;
  if (!property) return null;

  return (

     <>
      <PropertyCardDetails property={property} />
      <div className="max-w-4xl mx-auto px-8">
        <button
          className="bg-blue-600 text-white px-4 py-2 rounded"
          onClick={() => router.back()}
        >
          Back
        </button>
      </div>
    </>
  );
}
