<script setup>
import { ref } from "vue";

const isMobileMenuOpen = ref(false);
const toggleMobileMenu = () => {
  isMobileMenuOpen.value = !isMobileMenuOpen.value;
};
</script>

<template>
  <nav class="w-screen bg-white border-b border-white">
    <div
      class="max-w-7xl mx-auto w-full px-6 py-4 flex items-center justify-between"
    >
      <div class="flex items-center space-x-8">
        <router-link to="/" class="flex items-center space-x-2">
          <!-- Logo SVG -->
          <svg
            width="55"
            height="52"
            viewBox="0 0 55 52"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <!-- Path logo anda di sini -->
          </svg>
          <span class="font-bold text-lg text-[#003087] leading-tight">
            Penta Iota<br />Digital
          </span>
        </router-link>

        <div class="hidden md:flex items-center space-x-6 ml-15">
          <a href="#services" class="text-black hover:text-[#003087] transition"
            >Services</a
          >
          <a
            href="#portofolio"
            class="text-black hover:text-[#003087] transition"
            >Works</a
          >
          <a href="#contact" class="text-black hover:text-[#003087] transition"
            >Contact</a
          >
        </div>
      </div>

      <a
        href="https://wa.me/6281234567890"
        target="_blank"
        rel="noopener"
        class="hidden md:inline-block border border-black text-black px-5 py-2 rounded-full hover:bg-blue-900 hover:text-white transition text-sm"
      >
        Get to know
      </a>

      <button class="md:hidden" @click="toggleMobileMenu">
        <svg
          class="w-6 h-6 text-black"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M4 6h16M4 12h16M4 18h16"
          />
        </svg>
      </button>
    </div>

    <!-- Overlay saat mobile menu aktif -->
    <div
      v-if="isMobileMenuOpen"
      class="fixed inset-0 bg-black/80 z-40 md:hidden"
      @click="toggleMobileMenu"
    ></div>

    <!-- Mobile menu -->
    <div
      v-show="isMobileMenuOpen"
      class="fixed top-0 left-0 w-full h-[40vh] bg-white shadow-2xl z-50 px-10 py-6 space-y-4 overflow-auto md:hidden"
    >
      <button
        class="absolute top-4 right-6 text-gray-700"
        @click="toggleMobileMenu"
      >
        <svg
          class="w-6 h-6"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M4 6h16M4 12h16M4 18h16"
          />
        </svg>
      </button>

      <a href="#Services" class="block text-black hover:text-[#003087]"
        >Services</a
      >
      <a href="#portofolio" class="block text-black hover:text-[#003087]"
        >Works</a
      >
      <a href="#contact" class="block text-black hover:text-[#003087]"
        >Contact</a
      >
      <a
        href="https://wa.me/6281234567890"
        target="_blank"
        rel="noopener"
        class="inline-block border border-black text-black px-4 py-2 rounded-full hover:bg-black hover:text-white transition text-sm"
        >Get to know</a
      >
    </div>
  </nav>
</template>
