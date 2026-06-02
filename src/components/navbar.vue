<script setup>
import { RouterLink } from 'vue-router'
</script>

<template>
  <nav class="bg-green-500 text-white px-8 py-4 flex items-center justify-between shadow-lg font-[fantasy]">
    <img src="../assets/tour.png" class="h-10 shadow-xl" alt="logo" />
    <ul class="flex gap-8 text-sm font-medium w-full justify-end">
      <li>
        <RouterLink to="/" class="hover:text-yellow-300 font-bold">Home</RouterLink>
      </li>
      <li>
        <RouterLink to="/about" class="hover:text-yellow-300 font-bold">About Us</RouterLink>
      </li>
      <li>
        <RouterLink to="/service" class="hover:text-yellow-300 font-bold">Service</RouterLink>
      </li>
      <li class="relative group">
        <span class="hover:text-yellow-300 font-bold flex gap-1">Gallery<span>▼</span></span>
        <ul class="hidden group-hover:block absolute left-0 top-full bg-white text-green-900 rounded w-48 z-50 shadow-lg">
          <li><RouterLink to="/photos" class="block px-4 py-2 hover:bg-green-100 text-black">Photos</RouterLink></li>
          <li><RouterLink to="/videos" class="block px-4 py-2 hover:bg-green-100 text-black">Videos</RouterLink></li>
        </ul>
      </li>
      <li class="relative group">
        <span class="hover:text-yellow-300 font-bold flex gap-1">Destinations<span>▼</span></span>
        <ul class="hidden group-hover:block absolute left-0 top-full bg-white text-green-900 rounded w-56 z-50 shadow-lg">
          <li><RouterLink to="/kigali" class="block px-4 py-2 hover:bg-green-100 text-black">Kigali City</RouterLink></li>
          <li><RouterLink to="/northern" class="block px-4 py-2 hover:bg-green-100 text-black">Northern Province</RouterLink></li>
          <li><RouterLink to="/southern" class="block px-4 py-2 hover:bg-green-100 text-black">Southern Province</RouterLink></li>
          <li><RouterLink to="/eastern" class="block px-4 py-2 hover:bg-green-100 text-black">Eastern Province</RouterLink></li>
          <li><RouterLink to="/western" class="block px-4 py-2 hover:bg-green-100 text-black">Western Province</RouterLink></li>
        </ul>
      </li>
      <li>
        <RouterLink to="/contact" class="hover:text-yellow-300 font-bold">Contact</RouterLink>
        </li>
           <RouterLink
      to="/login"
      class="bg-yellow-400 text-green-900 px-4 py-2 rounded-xl font-bold hover:bg-yellow-300"
    >
      Login
    </RouterLink>
     
    </ul>
  </nav>
</template>    