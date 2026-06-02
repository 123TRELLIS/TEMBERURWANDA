<script setup>
import { RouterLink } from 'vue-router'
</script>

<template>
  <footer class="bg-green-800 text-white px-8 py-8 mt-12">
    
    <div class="max-w-7xl mx-auto flex flex-row flex-wrap justify-between gap-8">

      <!-- LEFT -->
      <div class="flex-1 min-w-[250px] space-y-4">
        <h3 class="text-yellow-300 font-bold text-lg">
          TEMBERA URWANDA
        </h3>

        <p class="text-sm text-green-200">
          Discover the beauty of the land of the thousand hills.
        </p>
      </div>

      <!-- CENTER -->
      <div class="flex-1 min-w-[250px] space-y-4">
        <h3 class="text-yellow-300 font-bold text-lg">
          Quick Links
        </h3>

        <ul class="space-y-2 text-sm">
          <li>
            <RouterLink to="/" class="hover:text-green-200 font-bold">
              Home
            </RouterLink>
          </li>

          <li>
            <RouterLink to="/about" class="hover:text-green-200 font-bold">
              About Us
            </RouterLink>
          </li>

          <li>
            <RouterLink to="/service" class="hover:text-green-200 font-bold">
              Services
            </RouterLink>
          </li>

          <li>
            <RouterLink to="/contact" class="hover:text-green-200 font-bold">
              Contact Us
            </RouterLink>
          </li>
        </ul>
      </div>

      <!-- RIGHT -->
     <!-- DESTINATIONS -->
<div class="flex-1 min-w-[220px] space-y-4">
  <h3 class="text-yellow-300 font-bold text-lg">
    Destinations
  </h3>

  <ul class="space-y-2 text-sm">
    <li>
      <RouterLink to="/kigali" class="hover:text-green-200 font-bold">
        Kigali City
      </RouterLink>
    </li>

    <li>
      <RouterLink to="/northern" class="hover:text-green-200 font-bold">
        Northern Province
      </RouterLink>
    </li>

    <li>
      <RouterLink to="/southern" class="hover:text-green-200 font-bold">
        Southern Province
      </RouterLink>
    </li>

    <li>
      <RouterLink to="/eastern" class="hover:text-green-200 font-bold">
        Eastern Province
      </RouterLink>
    </li>

    <li>
      <RouterLink to="/western" class="hover:text-green-200 font-bold">
        Western Province
      </RouterLink>
    </li>
  </ul>
</div>

<!-- CONTACTS -->
<div class="flex-1 min-w-[220px] space-y-4">
  <h3 class="text-yellow-300 font-bold text-lg">
    Contacts
  </h3>

  <ul class="space-y-2 text-white font-lighter">
    <li>ahantunyaburanga@gmail.com</li>
    <li>+250 788 823 899</li>
    <li>Kagugu, Kigali, Rwanda</li>
  </ul>
</div>

    <!-- COPYRIGHT -->
    <div class="border-t border-green-600 mt-8 pt-4 text-sm text-green-300 text-center">
      <p>© 2025 Visit Rwanda. All rights reserved.Done by SHAMI Tonny</p>
    </div>
    </div>
  </footer>
</template>