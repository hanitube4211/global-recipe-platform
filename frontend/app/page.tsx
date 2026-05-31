'use client';

export default function Home() {
  return (
    <div>
      <section className="text-center py-12">
        <h1 className="text-5xl font-bold mb-4 text-secondary">
          Welcome to Global Recipe Platform
        </h1>
        <p className="text-xl text-gray-700 mb-8">
          Discover delicious recipes from cuisines around the world
        </p>
        <div className="flex gap-4 justify-center">
          <a
            href="/recipes"
            className="btn btn-primary"
          >
            Browse Recipes
          </a>
          <a
            href="/cuisines"
            className="btn btn-secondary"
          >
            Explore Cuisines
          </a>
        </div>
      </section>

      <section className="py-12">
        <h2 className="text-3xl font-bold mb-8">Featured Categories</h2>
        <div className="recipe-grid">
          {['Italian', 'Japanese', 'Mexican'].map((cuisine) => (
            <div key={cuisine} className="card p-6 text-center">
              <h3 className="text-2xl font-bold mb-2">{cuisine}</h3>
              <p className="text-gray-600 mb-4">Explore {cuisine} cuisine</p>
              <a href={`/cuisines/${cuisine.toLowerCase()}`} className="btn btn-outline">
                View Recipes
              </a>
            </div>
          ))}
        </div>
      </section>

      <section className="py-12 bg-gray-50 rounded-lg">
        <h2 className="text-3xl font-bold mb-8">Quick Filters</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {['Vegan', 'Gluten-Free', 'Quick', 'Budget-Friendly'].map((tag) => (
            <a
              key={tag}
              href={`/dietary/${tag.toLowerCase()}`}
              className="card p-4 text-center hover:bg-primary hover:text-white transition"
            >
              {tag}
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}
