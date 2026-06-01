<template>
  <section class="min-h-screen bg-gradient-to-br from-slate-50 to-blue-100 text-slate-900 px-6 py-16">
    <div class="max-w-6xl mx-auto space-y-12">

      <!-- TITLE -->
      <div class="text-center">
        <h1 class="text-5xl md:text-6xl font-[fantasy] font-bold text-sky-800">
          Western Province
        </h1>
        <p class="mt-4 text-lg text-slate-600 max-w-3xl mx-auto">
          Explore the beauty of Western Rwanda, home to Lake Kivu,
          lush forests, stunning hills, and unforgettable adventures.
        </p>
      </div>

      <!-- HERO IMAGE -->
      <div class="rounded-3xl overflow-hidden shadow-xl">
        <img
          src="../../assets/view.jpg"
          alt="Western Province"
          class="w-full h-[450px] object-cover"
        />
      </div>

      <!-- FEATURE CARDS -->
      <div class="grid gap-6 md:grid-cols-2">

        <!-- Nature -->
        <div class="rounded-3xl bg-white p-8 shadow-lg hover:shadow-xl transition">
          <h2 class="text-2xl font-bold text-sky-700">
            Nature & Lakes
          </h2>

          <p class="mt-4 text-slate-600">
            Enjoy the peaceful shores of Lake Kivu, breathtaking waterfalls,
            green hills, and scenic nature trails.
          </p>

          <img
            src="../../assets/kivu.jpg"
            alt="Lake Kivu"
            class="mt-6 w-full h-56 object-cover rounded-2xl"
          />
        </div>

        <!-- Activities -->
        <div class="rounded-3xl bg-cyan-50 p-8 shadow-lg hover:shadow-xl transition">
          <h2 class="text-2xl font-bold text-sky-700">
            Outdoor Activities
          </h2>

          <p class="mt-4 text-slate-600">
            Experience boat cruises, kayaking, fishing,
            cycling trails, and mountain hikes.
          </p>

          <img
            src="../../assets/lake kivu.jpg"
            alt="Outdoor Activities"
            class="mt-6 w-full h-56 object-cover rounded-2xl"
          />
        </div>

      </div>

      <!-- TOURIST ATTRACTIONS -->
      <div class="bg-white rounded-3xl p-8 shadow-lg">
        <h2 class="text-3xl font-bold text-center text-sky-800 mb-8">
          Top Attractions
        </h2>

        <div class="grid gap-6 md:grid-cols-3">

          <div class="overflow-hidden rounded-2xl shadow">
            <img
              src="../../assets/canopy.jpg"
              alt="Nyungwe Forest"
              class="w-full h-56 object-cover"
            />
            <div class="p-4">
              <h3 class="font-bold">Nyungwe Forest</h3>
            </div>
          </div>

          <div class="overflow-hidden rounded-2xl shadow">
            <img
              src="../../assets/.jpg"
              alt="Lake Kivu"
              class="w-full h-56 object-cover"
            />
            <div class="p-4">
              <h3 class="font-bold">Lake Kivu</h3>
            </div>
          </div>

          <div class="overflow-hidden rounded-2xl shadow">
            <img
              src="../../assets/canopy.jpg"
              alt="Canopy Walk"
              class="w-full h-56 object-cover"
            />
            <div class="p-4">
              <h3 class="font-bold">Canopy Walkway</h3>
            </div>
          </div>

        </div>
      </div>

      <!-- GALLERY -->
      <div>
        <h2 class="text-4xl font-bold text-center text-sky-800 mb-8">
          Western Province Gallery
        </h2>

        <div class="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

          <img src="../../assets/canopy.jpg" class="h-64 w-full object-cover rounded-3xl shadow-lg" />
          <img src="../../assets/lake-kivu.jpg" class="h-64 w-full object-cover rounded-3xl shadow-lg" />
          <img src="../../assets/nyungwe-forest.jpg" class="h-64 w-full object-cover rounded-3xl shadow-lg" />
          <img src="../../assets/musanze-caves.jpg" class="h-64 w-full object-cover rounded-3xl shadow-lg" />
          <img src="../../assets/karisimbi.jpg" class="h-64 w-full object-cover rounded-3xl shadow-lg" />
          <img src="../../assets/fazenda.jpg" class="h-64 w-full object-cover rounded-3xl shadow-lg" />

        </div>
      </div>

    </div>
  </section>
</template>