```vue
<template>
  <section class="min-h-screen bg-gradient-to-b from-white to-green-50 px-6 py-16">

    <!-- TITLE -->
    <div class="max-w-6xl mx-auto text-center mb-12">
      <h1
        class="text-5xl md:text-6xl font-bold text-green-700 font-[fantasy]"
      >
        Rwanda Photo Gallery
      </h1>

      <p class="mt-4 text-lg text-slate-600 max-w-2xl mx-auto">
        Explore beautiful snapshots from Rwanda’s landscapes,
        wildlife, culture, and modern city life.
      </p>
    </div>

    <!-- GALLERY -->
    <div class="max-w-6xl mx-auto grid gap-6 sm:grid-cols-2 lg:grid-cols-4">

      <!-- IMAGE 1 -->
      <div
        class="group relative h-80 rounded-3xl overflow-hidden shadow-xl"
      >
        <img
          src="/src/assets/kigali.jpg"
          alt="Kigali Skyline"
          class="w-full h-full object-cover transition duration-500 group-hover:scale-110"
        />

        <div
          class="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end p-5"
        >
          <h2 class="text-white text-2xl font-bold">
            Kigali Skyline
          </h2>
        </div>
      </div>

      <!-- IMAGE 2 -->
      <div
        class="group relative h-80 rounded-3xl overflow-hidden shadow-xl"
      >
        <img
          src="/src/assets/hills.jpg"
          alt="Rolling Hills"
          class="w-full h-full object-cover transition duration-500 group-hover:scale-110"
        />

        <div
          class="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end p-5"
        >
          <h2 class="text-white text-2xl font-bold">
            Rolling Hills
          </h2>
        </div>
      </div>

      <!-- IMAGE 4 -->
      <div
        class="group relative h-80 rounded-3xl overflow-hidden shadow-xl"
      >
        <img
          src="/src/assets/Rwanda 🇷🇼.jpg"
          alt="National Parks"
          class="w-full h-full object-cover transition duration-500 group-hover:scale-110"
        />

        <div
          class="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end p-5"
        >
          <h2 class="text-white text-2xl font-bold">
            National Parks
          </h2>
        </div>
      </div>

    </div>
  </section>
</template>
```
