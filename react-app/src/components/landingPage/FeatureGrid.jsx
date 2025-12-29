// components/landingPage/FeatureGrid.jsx
export default function FeatureGrid({ title, items }) {
  return (
    <section className="bg-gray-50 py-5">
      <h2 className="text-3xl font-bold text-center mt-4 mb-8 text-primary-600 font-brand">
        {title}
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 pt-5 gap-5 pb-5 max-w-6xl mx-auto">
        {items.map((item, index) => (
          <div
            key={index}
            className="border rounded-lg shadow-lg hover:scale-105 transition-transform duration-500"
          >
            <div className="bg-gradient-to-r from-primary-bgFrom to-primary-bgTo rounded-t-lg flex items-center justify-center gap-2 py-2 mb-3">
              {item.icon}
              <h1 className="text-center text-xl font-bold font-brand text-primary-600">
                {item.title}
              </h1>
            </div>
            <p className="text-primary-600 font-brand text-base md:text-lg text-center px-4">
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
