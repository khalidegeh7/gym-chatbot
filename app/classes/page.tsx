import { getGymData } from "@/lib/gymData";

export default function ClassesPage() {
  const data = getGymData();
  return (
    <div className="max-w-6xl mx-auto px-6 py-16">
      <h1 className="text-4xl font-bold text-blue-900 mb-10">
        Gym Classes
      </h1>
  
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {data.classes.map((classItem, index) => (
          <div
            key={index}
            className="bg-white rounded-xl border border-blue-100 p-6 shadow-sm hover:shadow-lg transition"
          >
            <h2 className="text-2xl font-semibold text-blue-900 mb-2">
              {classItem.name}
            </h2>
  
            <div className="text-sm text-gray-500 mb-4">
              {classItem.schedule} • {classItem.difficulty}
            </div>
  
            <p className="text-gray-700 mb-4">
              {classItem.description}
            </p>
  
            <span className="text-blue-700 font-semibold">
              Trainer: {classItem.trainer}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
  
}
