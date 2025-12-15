import { getGymData } from "@/lib/gymData";

export default function MembershipsPage() {
  const data = getGymData();
  const memberships = data.memberships;

  return (
    <div className="max-w-6xl mx-auto px-6 py-16">
      <h1 className="text-4xl font-bold text-blue-900 mb-10">
        Membership Plans
      </h1>
  
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {memberships.map((member, index) => (
          <div
            key={index}
            className="bg-white rounded-xl border border-blue-100 p-8 shadow-sm hover:shadow-lg transition"
          >
            <h2 className="text-2xl font-semibold mb-2">
              {member.type}
            </h2>
  
            <p className="text-3xl font-bold text-blue-700 mb-4">
              {member.price}
            </p>
  
            <p className="text-gray-700">
              {member.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
  
}
