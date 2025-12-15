import { getGymData } from "../../lib/gymData";

export default function TrainersPage() {
  const data = getGymData();

  return (
    <main className="max-w-4xl mx-auto py-12 px-4">
      <h1 className="text-4xl font-bold text-blue-900 mb-10">Our Trainers</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {data.trainers.map((trainer, idx) => (
          <div
            key={idx}
            className="bg-white rounded-xl border border-blue-100 p-8 shadow-sm hover:shadow-lg transition"

          >
            <h2 className="text-2xl font-semibold text-blue-900">{trainer.name}</h2>
            <p className="text-sm text-gray-600 mt-1"><strong>Specialty:</strong> {trainer.specialty}</p>
            <p className="mt-4 text-gray-700">{trainer.bio}</p>
          </div>
        ))}
      </div>
    </main>
  );
}

  
