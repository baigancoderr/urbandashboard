export default function ReadymadeLeft({ property }) {
  return (
    <div className="bg-white rounded-2xl border p-6 space-y-6">

      <img
        src={property.image}
        alt={property.title}
        className="w-full h-[360px] object-cover rounded-xl"
      />

      <div>
        <h1 className="text-2xl font-semibold">{property.title}</h1>
        <p className="text-gray-500">{property.location}</p>
      </div>

      <div className="grid grid-cols-3 gap-4 text-center">
        <div>
          <p className="text-sm text-gray-500">Bedrooms</p>
          <p className="font-semibold">{property.beds}</p>
        </div>
        <div>
          <p className="text-sm text-gray-500">Bathrooms</p>
          <p className="font-semibold">{property.baths}</p>
        </div>
        <div>
          <p className="text-sm text-gray-500">Area</p>
          <p className="font-semibold">{property.area}</p>
        </div>
      </div>

      <div>
        <h3 className="font-semibold mb-2">About Property</h3>
        <p className="text-gray-600">{property.description}</p>
      </div>

    </div>
  );
}
