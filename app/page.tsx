export default function HomePage() {
  return (
    <div>
      {/* HERO SECTION */}
      <section className="bg-gradient-to-r from-blue-900 to-blue-700 text-white">
        <div className="max-w-6xl mx-auto px-6 py-24 text-center">
          <h1 className="text-5xl md:text-6xl font-extrabold mb-7">
            ViteGym
          </h1>
          <h2 className="text-3xl mb-6"
          >Train Smarter. Get Stronger.</h2>

          <p className="text-lg md:text-xl text-blue-100 max-w-2xl mx-auto mb-10">
            Flexible memberships, expert trainers, and a smart AI gym assistant
            to help you reach your fitness goals.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/memberships"
              className="bg-white text-blue-900 font-semibold px-8 py-4 rounded-md hover:bg-blue-100 transition"
            >
              View Memberships
            </a>

            <a
              href="/chat"
              className="border border-white font-semibold px-8 py-4 rounded-md hover:bg-white hover:text-blue-900 transition"
            >
              Ask the Gym Assistant
            </a>
          </div>
        </div>
      </section>

      {/* FEATURES SECTION */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <h2 className="text-3xl font-bold text-center text-blue-900 mb-12">
          Everything You Need to Succeed
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <Feature
            title="Classes"
            description="From HIIT to Yoga, train your way with flexible class schedules."
            link="/classes"
          />

          <Feature
            title="Expert Trainers"
            description="Certified professionals to guide, motivate, and push you further."
            link="/trainers"
          />

          <Feature
            title="Smart Gym Assistant"
            description="Ask questions about classes, trainers, or memberships instantly."
            link="/chat"
          />
        </div>
      </section>
    </div>
  );
}

function Feature({
  title,
  description,
  link,
}: {
  title: string;
  description: string;
  link: string;
}) {
  return (
    <a
      href={link}
      className="bg-white rounded-xl p-8 shadow-md hover:shadow-xl transition border border-blue-100"
    >
      <h3 className="text-xl font-semibold text-blue-900 mb-3">{title}</h3>
      <p className="text-gray-600 mb-4">{description}</p>
      <span className="text-blue-700 font-semibold">Learn more →</span>
    </a>
  );
}
