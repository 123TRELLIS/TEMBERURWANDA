<script setup>
//import Home from './components/views/home.vue';
import Navbar from './components/navbar.vue';
import Footer from './components/footer.vue';
import { RouterView } from 'vue-router';
</script>
<template>
  <Navbar />
  <RouterView/>
  <Footer/>
  <!--- <Home /> --->
</template>