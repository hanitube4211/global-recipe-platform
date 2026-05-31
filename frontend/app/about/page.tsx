export default function AboutPage() {
  return (
    <div className="max-w-3xl mx-auto">
      <h1 className="text-4xl font-bold mb-8">About Global Recipe Platform</h1>

      <div className="prose prose-lg max-w-none space-y-6">
        <section>
          <h2 className="text-2xl font-bold mb-4">Our Mission</h2>
          <p>
            Global Recipe Platform is dedicated to bringing the world's cuisines to your kitchen. We believe that great food connects people, cultures, and communities. Our mission is to make it easy for anyone to discover, learn, and share recipes from around the globe.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4">Our Story</h2>
          <p>
            Founded in 2024, Global Recipe Platform started with a simple idea: create a comprehensive, user-friendly recipe platform that celebrates culinary diversity. Today, we host over 100,000 recipes from 60+ cuisines, serving millions of food enthusiasts worldwide.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4">Our Values</h2>
          <ul className="list-disc list-inside space-y-2">
            <li><strong>Inclusivity:</strong> We celebrate all cuisines and dietary preferences</li>
            <li><strong>Quality:</strong> We maintain high standards for recipe accuracy and food safety</li>
            <li><strong>Community:</strong> We foster a supportive community of home cooks and food lovers</li>
            <li><strong>Innovation:</strong> We continuously improve our platform to serve you better</li>
            <li><strong>Sustainability:</strong> We promote responsible cooking and eating practices</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4">Get In Touch</h2>
          <p>
            Have questions or feedback? We'd love to hear from you! Visit our <a href="/contact" className="text-primary hover:underline">contact page</a> to reach out.
          </p>
        </section>
      </div>
    </div>
  );
}
