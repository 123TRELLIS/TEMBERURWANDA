<template>
  <section class="min-h-screen bg-gradient-to-br from-white to-rose-100 text-slate-900 px-6 py-16">
    <div class="max-w-6xl mx-auto space-y-12">

      <!-- TITLE -->
      <div class="text-center">
        <h1 class="text-5xl md:text-6xl font-[fantasy] font-bold text-rose-700">
          Southern Province
        </h1>

        <p class="mt-4 text-lg text-slate-600 max-w-3xl mx-auto">
          Discover Rwanda's Southern Province, known for its rich culture,
          rolling hills, tea plantations, historical landmarks, and beautiful landscapes.
        </p>
      </div>

      <!-- HERO IMAGE -->
      <div class="overflow-hidden rounded-3xl shadow-xl">
        <img
          src="../../assets/museum.jpg"
          alt="Southern Province"
          class="w-full h-[450px] object-cover"
        />
      </div>

      <!-- FEATURE CARDS -->
      <div class="grid gap-6 md:grid-cols-2">

        <!-- Cultural Sites -->
        <div class="bg-rose-50 rounded-3xl p-8 shadow-lg hover:shadow-xl transition">
          <h2 class="text-2xl font-bold text-rose-700">
            Cultural Sites
          </h2>

          <p class="mt-4 text-slate-600">
            Explore traditional communities, historical landmarks,
            cultural villages, and local craft centers.
          </p>

          <img
            src="../../assets/museum.jpg"
            alt="Cultural Site"
            class="mt-6 w-full h-56 object-cover rounded-2xl"
          />
        </div>

        <!-- Nature -->
        <div class="bg-slate-100 rounded-3xl p-8 shadow-lg hover:shadow-xl transition">
          <h2 class="text-2xl font-bold text-slate-700">
            Nature Walks
          </h2>

          <p class="mt-4 text-slate-600">
            Enjoy scenic countryside trails, green tea plantations,
            and breathtaking hilltop views.
          </p>

          <img
            src="../../assets/tea-plantation.jpg"
            alt="Tea Plantation"
            class="mt-6 w-full h-56 object-cover rounded-2xl"
          />
        </div>

      </div>

      <!-- TOP DESTINATIONS -->
      <div class="bg-white rounded-3xl p-8 shadow-lg">
        <h2 class="text-3xl font-bold text-center text-rose-700 mb-8">
          Top Attractions
        </h2>

        <div class="grid gap-6 md:grid-cols-3">

          <div class="overflow-hidden rounded-2xl shadow-lg">
            <img
              src="../../assets/museum2.jpg"
              alt="Ethnographic Museum"
              class="w-full h-56 object-cover"
            />
            <div class="p-4">
              <h3 class="font-bold">Ethnographic Museum</h3>
            </div>
          </div>

          <div class="overflow-hidden rounded-2xl shadow-lg">
            <img
              src="../../assets/tea-plantation.jpg"
              alt="Tea Estate"
              class="w-full h-56 object-cover"
            />
            <div class="p-4">
              <h3 class="font-bold">Tea Estates</h3>
            </div>
          </div>

          <div class="overflow-hidden rounded-2xl shadow-lg">
            <img
              src="../../assets/museum.jpg"
              alt="King's Palace"
              class="w-full h-56 object-cover"
            />
            <div class="p-4">
              <h3 class="font-bold">King's Palace Museum</h3>
            </div>
          </div>

        </div>
      </div>

      <!-- GALLERY -->
      <div>
        <h2 class="text-4xl font-bold text-center text-rose-700 mb-8">
          Southern Province Gallery
        </h2>

        <div class="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

          <img src="../../assets/museum.jpg" class="w-full h-64 object-cover rounded-3xl shadow-lg" />
          <img src="../../assets/tea-plantation.jpg" class="w-full h-64 object-cover rounded-3xl shadow-lg" />
          <img src="../../assets/canopy.jpg" class="w-full h-64 object-cover rounded-3xl shadow-lg" />
          <img src="../../assets/south.jpg" class="w-full h-64 object-cover rounded-3xl shadow-lg" />
          <img src="../../assets/huye stadium.jpg" class="w-full h-64 object-cover rounded-3xl shadow-lg" />
          <img src="../../assets/view.jpg" class="w-full h-64 object-cover rounded-3xl shadow-lg" />

        </div>
      </div>

    </div>
  </section>
</template>