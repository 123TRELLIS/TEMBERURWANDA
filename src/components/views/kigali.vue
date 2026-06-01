<template>
  <section class="min-h-screen bg-gradient-to-br from-slate-50 to-green-100 text-slate-900 px-6 py-16">
    <div class="max-w-6xl mx-auto space-y-12">

      <!-- TITLE -->
      <div class="text-center">
        <h1 class="text-5xl md:text-6xl font-[sans-serif] font-bold text-green-800">
          Kigali City
        </h1>
        <p class="mt-4 text-lg text-slate-600 max-w-3xl mx-auto">
          Discover Rwanda's vibrant capital city, known for its cleanliness,
          beautiful hills, rich culture, modern infrastructure, and welcoming people.
        </p>
      </div>

      <!-- HERO IMAGE -->
      <div class="rounded-3xl overflow-hidden shadow-xl">
        <img
          src="../../assets/welcome.jpg"
          alt="Kigali City"
          class="w-full h-[450px] object-cover"
        />
      </div>

      <!-- HIGHLIGHTS -->
      <div class="grid gap-6 md:grid-cols-2">
        <div class="rounded-3xl bg-white p-8 shadow-lg hover:shadow-xl transition">
          <h2 class="text-2xl font-bold text-green-700">
            City Highlights
          </h2>
          <p class="mt-4 text-slate-600">
            Explore Kigali's famous landmarks, museums, cultural centers,
            restaurants, and breathtaking viewpoints.
          </p>

          <!-- IMAGE SPACE -->
          <div class="mt-6">
            <img
              src="../../assets/Kigali City Center.jpg"
              alt="Kigali Highlight"
              class="w-full h-56 object-cover rounded-2xl"
            />
          </div>
        </div>

        <div class="rounded-3xl bg-white p-8 shadow-lg hover:shadow-xl transition">
          <h2 class="text-2xl font-bold text-green-700">
            Local Life
          </h2>
          <p class="mt-4 text-slate-600">
            Experience vibrant markets, coffee shops, community events,
            and authentic Rwandan hospitality.
          </p>

          <!-- IMAGE SPACE -->
          <div class="mt-6">
            <img
              src="../../assets/Convention.jpg"
              alt="Local Life"
              class="w-full h-56 object-cover rounded-2xl"
            />
          </div>
        </div>
      </div>

      <!-- PHOTO GALLERY -->
      <div>
        <h2 class="text-4xl font-bold text-center text-green-800 mb-8">
          Kigali Gallery
        </h2>

        <div class="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

          <!-- Gallery Image 1 -->
          <div class="bg-white rounded-3xl overflow-hidden shadow-lg">
            <img
              src="../../assets/tall.jpg"
              alt="Gallery Image"
              class="w-full h-64 object-cover"
            />
          </div>

          <!-- Gallery Image 2 -->
          <div class="bg-white rounded-3xl overflow-hidden shadow-lg">
            <img
              src="../../assets/Radisson Blu Kigali.jpg"
              alt="Gallery Image"
              class="w-full h-64 object-cover"
            />
          </div>

          <!-- Gallery Image 3 -->
          <div class="bg-white rounded-3xl overflow-hidden shadow-lg">
            <img
              src="../../assets/home.jpg"
              alt="Gallery Image"
              class="w-full h-64 object-cover"
            />
          </div>

          <!-- Gallery Image 4 -->
          <div class="bg-white rounded-3xl overflow-hidden shadow-lg">
            <img
              src="../../assets/fazenda.jpg"
              alt="Gallery Image"
              class="w-full h-64 object-cover"
            />
          </div>

          <!-- Gallery Image 5 -->
          <div class="bg-white rounded-3xl overflow-hidden shadow-lg">
            <img
              src="../../assets/stadium.jpg"
              alt="Gallery Image"
              class="w-full h-64 object-cover"
            />
          </div>

          <!-- Gallery Image 6 -->
          <div class="bg-white rounded-3xl overflow-hidden shadow-lg">
            <img
              src="../../assets/rwanda aesthetic.jpg"
              alt="Gallery Image"
              class="w-full h-64 object-cover"
            />
          </div>

        </div>
      </div>

    </div>
  </section>
</template>