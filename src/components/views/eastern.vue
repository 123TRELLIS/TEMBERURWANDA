<template>
  <section class="min-h-screen bg-gradient-to-br from-slate-50 to-emerald-100 text-slate-900 px-6 py-16">
    <div class="max-w-6xl mx-auto space-y-12">

      <!-- TITLE -->
      <div class="text-center">
        <h1 class="text-5xl md:text-6xl font-[fantasy] font-bold text-emerald-800">
          Eastern Province
        </h1>

        <p class="mt-4 text-lg text-slate-600 max-w-3xl mx-auto">
          Experience Rwanda's wildlife, lakes, savannah landscapes,
          and peaceful countryside in the beautiful Eastern Province.
        </p>
      </div>

      <!-- HERO IMAGE -->
      <div class="overflow-hidden rounded-3xl shadow-xl">
        <img
          src="../../assets/muhazi.jpg"
          alt="Eastern Province"
          class="w-full h-[450px] object-cover"
        />
      </div>

      <!-- FEATURE CARDS -->
      <div class="grid gap-6 md:grid-cols-2">

        <!-- Lakes -->
        <div class="bg-white rounded-3xl p-8 shadow-lg hover:shadow-xl transition">
          <h2 class="text-2xl font-bold text-emerald-700">
            Lakes & Communities
          </h2>

          <p class="mt-4 text-slate-600">
            Discover beautiful lakes, traditional villages,
            fishing communities, and peaceful countryside scenery.
          </p>

          <img
            src="../../assets/UMVA Muhazi.jpg"
            alt="Eastern Lakes"
            class="mt-6 w-full h-56 object-cover rounded-2xl"
          />
        </div>

        <!-- Wildlife -->
        <div class="bg-green-50 rounded-3xl p-8 shadow-lg hover:shadow-xl transition">
          <h2 class="text-2xl font-bold text-green-700">
            Wildlife Reserves
          </h2>

          <p class="mt-4 text-slate-600">
            Explore Akagera National Park, bird-watching trails,
            and diverse wildlife including lions, elephants, and giraffes.
          </p>

          <img
            src="../../assets/elephant.jpg"
            alt="Wildlife"
            class="mt-6 w-full h-56 object-cover rounded-2xl"
          />
        </div>

      </div>

      <!-- TOP DESTINATIONS -->
      <div class="bg-white rounded-3xl p-8 shadow-lg">
        <h2 class="text-3xl font-bold text-center text-emerald-800 mb-8">
          Top Attractions
        </h2>

        <div class="grid gap-6 md:grid-cols-3">

          <div class="overflow-hidden rounded-2xl shadow-lg">
            <img
              src="../../assets/akagera.jpg"
              alt="Akagera National Park"
              class="w-full h-56 object-cover"
            />
            <div class="p-4">
              <h3 class="font-bold">Akagera National Park</h3>
            </div>
          </div>

          <div class="overflow-hidden rounded-2xl shadow-lg">
            <img
              src="../../assets/UMVA Muhazi.jpg"
              alt="Lake Muhazi"
              class="w-full h-56 object-cover"
            />
            <div class="p-4">
              <h3 class="font-bold">Lake Muhazi</h3>
            </div>
          </div>

          <div class="overflow-hidden rounded-2xl shadow-lg">
            <img
              src="../../assets/eastern-savannah.jpg"
              alt="Eastern Savannah"
              class="w-full h-56 object-cover"
            />
            <div class="p-4">
              <h3 class="font-bold">Eastern Savannah</h3>
            </div>
          </div>

        </div>
      </div>

      <!-- GALLERY -->
      <div>
        <h2 class="text-4xl font-bold text-center text-emerald-800 mb-8">
          Eastern Province Gallery
        </h2>

        <div class="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

          <img src="../../assets/UMVA Muhazi.jpg" class="w-full h-64 object-cover rounded-3xl shadow-lg" />
          <img src="../../assets/eastern-savannah.jpg" class="w-full h-64 object-cover rounded-3xl shadow-lg" />
          <img src="../../assets/akagera.jpg" class="w-full h-64 object-cover rounded-3xl shadow-lg" />
          <img src="../../assets/elephant.jpg" class="w-full h-64 object-cover rounded-3xl shadow-lg" />
          <img src="../../assets/Rwanda.jpg" class="w-full h-64 object-cover rounded-3xl shadow-lg" />
          <img src="../../assets/Akagera National Park is Rwanda's last refuge for….jpg" class="w-full h-64 object-cover rounded-3xl shadow-lg" />

        </div>
      </div>

    </div>
  </section>
</template> 098