<template>
  <div class="min-h-screen bg-green-100 flex items-center justify-center px-4">
    <div class="bg-white p-8 rounded-2xl shadow-2xl w-full max-w-md">
      <h1 class="text-3xl font-bold text-center text-green-700 mb-6">
        Create Account
      </h1>

      <form class="space-y-4">
        <!-- Name -->
        <div>
          <label class="block text-gray-700 font-medium mb-1">Full Name</label>
          <input
            type="text"
            placeholder="Enter your full name"
            class="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
          />
        </div>

        <!-- Email -->
        <div>
          <label class="block text-gray-700 font-medium mb-1">Email</label>
          <input
            type="email"
            placeholder="Enter your email"
            class="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"/>
        </div>

        <!-- Phone Number -->
        <div>
          <label class="block text-gray-700 font-medium mb-1">Phone Number</label>
          <input
            type="tel"
            placeholder="Enter your phone number"
            class="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
          />
        </div>

        <!-- Age -->
        <div>
          <label class="block text-gray-700 font-medium mb-1">Age</label>
          <input
            type="number"
            placeholder="Enter your age"
            class="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
          />
        </div>

        <!-- Gender -->
        <div>
          <label class="block text-gray-700 font-medium mb-1">Gender</label>
          <select
            class="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
          >
            <option value="">Select Gender</option>
            <option>Male</option>
            <option>Female</option>
            <option>Other</option>
          </select>
        </div>

        <!-- Password -->
        <div>
          <label class="block text-gray-700 font-medium mb-1">Password</label>
          <input
            type="password"
            placeholder="Create a password"
            class="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
          />
        </div>

        <!-- Register Button -->
        <button
          type="submit"
          class="w-full bg-white text-white py-3 rounded-lg font-semibold hover:bg-green-700 transition"
        >
          Register
        </button>

        <!-- Login Link -->
        <p class="text-center text-gray-600">
          Already have an account?
          <RouterLink
            to="/login"
            class="text-green-600 font-semibold hover:underline"
          >
            Login
          </RouterLink>
        </p>
      </form>
    </div>
  </div>
</template>

<script setup>
import { RouterLink } from 'vue-router'
</script>