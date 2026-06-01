```vue
<script setup>
import homeImage from '../../assets/home.jpg'
</script>

<template>
  <section
    class="relative min-h-screen w-full bg-cover bg-center bg-no-repeat flex items-center justify-center text-white"
    :style="{ backgroundImage: `url(${homeImage})` }"
  >
    <!-- OVERLAY -->
    <div class="absolute inset-0 bg-black/50"></div>

    <!-- CONTENT -->
    <div class="relative z-10 text-center px-6 sm:px-12 font-[fantasy]">

      <h1
        class="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight leading-tight sm:leading-snug"
      >
        <span
          class="block text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 via-yellow-400 to-amber-500"
        >
          Discover Rwanda's Magic
        </span>
      </h1>

      <p
        class="mt-6 text-lg sm:text-xl text-white/90 max-w-2xl mx-auto"
      >
        Journey through vibrant hills, sparkling lakes, and warm cultural stories — all wrapped in the beauty and spirit of Rwanda.
      </p>

    </div>
  </section>
</template>
```
