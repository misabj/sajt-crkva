export default function Contact() {
  return (
    <section className="max-w-3xl mx-auto p-6 bg-white rounded-md shadow-md my-16">
      <h1 className="text-4xl font-extrabold mb-6 text-center text-gray-900">Контакт</h1>
      <p className="mb-10 text-center text-gray-700 text-lg">
        Имаш питање или желиш да нам се обратиш? Попуни форму испод и јави нам се!
      </p>

      <form action="https://formspree.io/f/mjyrerza" method="POST" className="space-y-6">
        <div>
          <label htmlFor="name" className="block mb-2 font-semibold text-gray-700">Име</label>
          <input
            id="name"
            name="name"
            type="text"
            placeholder="Ваше име"
            className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
            required
          />
        </div>

        <div>
          <label htmlFor="email" className="block mb-2 font-semibold text-gray-700">Емаил</label>
          <input
            id="email"
            name="email"
            type="email"
            placeholder="Ваш емаил"
            className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
            required
          />
        </div>

        <div>
          <label htmlFor="message" className="block mb-2 font-semibold text-gray-700">Порука</label>
          <textarea
            id="message"
            name="message"
            rows="5"
            placeholder="Унесите вашу поруку овде..."
            className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
            required
          />
        </div>

        <button
          type="submit"
          className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-semibold py-3 rounded-md hover:brightness-110 transition"
        >
          Пошаљи поруку
        </button>
      </form>
    </section>
  );
}
