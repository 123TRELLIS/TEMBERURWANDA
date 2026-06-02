<template>
  <section class="min-h-screen bg-gradient-to-br from-white to-blue-100 text-slate-900 px-6 py-16">
    <div class="max-w-6xl mx-auto space-y-12">

      <!-- TITLE -->
      <div class="text-center">
        <h1 class="text-5xl md:text-6xl font-[fantasy] font-bold text-blue-700">
          Northern Province
        </h1>

        <p class="mt-4 text-lg text-slate-600 max-w-3xl mx-auto">
          Home to Rwanda's famous volcanoes, mountain gorillas,
          breathtaking landscapes, and unforgettable adventure experiences.
        </p>
      </div>

      <!-- HERO IMAGE -->
      <div class="overflow-hidden rounded-3xl shadow-xl">
        <img
          src="../../assets/hills.jpg"
          alt="Northern Province"
          class="w-full h-[450px] object-cover"
        />
      </div>

      <!-- FEATURES -->
      <div class="grid gap-6 md:grid-cols-2">

        <!-- Volcanoes Park -->
        <div class="bg-emerald-50 rounded-3xl p-8 shadow-lg hover:shadow-xl transition">
          <h2 class="text-2xl font-bold text-emerald-700">
            Volcanoes National Park
          </h2>

          <p class="mt-4 text-slate-600">
            Discover mountain gorillas, golden monkeys,
            bamboo forests, and Rwanda's most iconic wildlife destination.
          </p>

          <img
            src="../../assets/gorilla.jpg"
            alt="Mountain Gorilla"
            class="mt-6 w-full h-56 object-cover rounded-2xl"
          />
        </div>

        <!-- Adventure -->
        <div class="bg-blue-50 rounded-3xl p-8 shadow-lg hover:shadow-xl transition">
          <h2 class="text-2xl font-bold text-blue-700">
            Adventure Activities
          </h2>

          <p class="mt-4 text-slate-600">
            Hike volcanic peaks, explore Musanze caves,
            and enjoy spectacular views of the Virunga Mountains.
          </p>

          <img
            src="../../assets/Rwanda _ Musanze.jpg"
            alt="Virunga Mountains"
            class="mt-6 w-full h-56 object-cover rounded-2xl"
          />
        </div>

      </div>

      <!-- TOP DESTINATIONS -->
      <div class="bg-white rounded-3xl p-8 shadow-lg">
        <h2 class="text-3xl font-bold text-center text-blue-700 mb-8">
          Top Destinations
        </h2>

        <div class="grid gap-6 md:grid-cols-3">

          <div class="overflow-hidden rounded-2xl shadow-lg">
            <img
              src="../../assets/gorilla.jpg"
              alt="Volcanoes National Park"
              class="w-full h-56 object-cover"
            />
            <div class="p-4">
              <h3 class="font-bold">Volcanoes National Park</h3>
            </div>
          </div>

          <div class="overflow-hidden rounded-2xl shadow-lg">
            <img
              src="../../assets/Rwanda.jpg"
              alt="Musanze Caves"
              class="w-full h-56 object-cover"
            />
            <div class="p-4">
              <h3 class="font-bold">Musanze Caves</h3>
            </div>
          </div>

          <div class="overflow-hidden rounded-2xl shadow-lg">
            <img
              src="../../assets/volcanoes.jpg"
              alt="Mount Karisimbi"
              class="w-full h-56 object-cover"
            />
            <div class="p-4">
              <h3 class="font-bold">Mount Karisimbi</h3>
            </div>
          </div>

        </div>
      </div>

      <!-- GALLERY -->
      <div>
        <h2 class="text-4xl font-bold text-center text-blue-700 mb-8">
          Northern Province Gallery
        </h2>

        <div class="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

          <img src="../../assets/gorilla.jpg" class="w-full h-64 object-cover rounded-3xl shadow-lg" />
          <img src="../../assets/hills.jpg" class="w-full h-64 object-cover rounded-3xl shadow-lg" />
          <img src="../../assets/Rwanda _ Musanze.jpg" class="w-full h-64 object-cover rounded-3xl shadow-lg" />
          <img src="../../assets/Rwanda.jpg" class="w-full h-64 object-cover rounded-3xl shadow-lg" />
          <img src="../../assets/volcanoes.jpg" class="w-full h-64 object-cover rounded-3xl shadow-lg" />
          <img src="../../assets/tea-plantation.jpg" class="w-full h-64 object-cover rounded-3xl shadow-lg" />

        </div>
      </div>

    </div>
  </section>
</template>