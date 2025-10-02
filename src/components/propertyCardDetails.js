'use client';

const avatars = {
    mary: 'https://i.pravatar.cc/150?img=5',
    john: 'https://i.pravatar.cc/150?img=15',
    peter: 'https://i.pravatar.cc/150?img=25',
};

export default function PropertyCardDetails({ property }) {
    if (!property) return null;

    return (<main className="max-w-4xl mx-auto px-4">
        <div className="max-w-4xl mx-auto px-4 py-10">
            <h1 className="text-3xl font-bold mb-4">{property.title}</h1>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                {property.images.map((img, idx) => (
                    <img
                        key={idx}
                        src={`/uploads/${img}`}
                        alt={`${property.title} image ${idx + 1}`}
                        className="w-full h-64 object-cover rounded"
                    />
                ))}
            </div>

            <p className="mb-2 text-lg font-semibold">
                Price: ₦{property.price.toLocaleString()}
            </p>
            <p className="mb-4 text-gray-700 dark:text-gray-300">{property.description}</p>
            <p className="mb-2 text-sm text-gray-500">Type: {property.type}</p>
            <p className="mb-4 text-sm text-gray-500">Location: {property.location}</p>

            <div className="flex items-center mt-6 p-4 border rounded bg-gray-50 dark:bg-gray-700">
                <img
                    src={avatars[property.listedByName?.toLowerCase()] || 'https://i.pravatar.cc/150?img=1'}
                    alt={property.listedByName}
                    className="w-12 h-12 rounded-full mr-4"
                />
                <div>
                    <p className="font-semibold">{property.listedByName || 'Anonymous'}</p>
                    <p className="text-sm text-gray-600 dark:text-gray-300">
                        Contact: {property.listedByEmail}
                    </p>
                </div>
            </div>
        </div></main>
    );
}
