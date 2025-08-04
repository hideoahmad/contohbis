<template>
  <section class="bg-white py-16 px-4">
    <div class="max-w-6xl mx-auto">
      <h2 class="text-2xl md:text-3xl font-semibold text-black mb-6">
        Why you have to deal with us?
      </h2>

      <div class="min-h-[140px] flex items-center relative overflow-hidden">
        <transition name="fade-slide" mode="out-in">
          <p
            :key="currentIndex"
            class="text-lg text-gray-800 max-w-4xl text-justify absolute w-full"
          >
            “{{ slides[currentIndex] }}”
          </p>
        </transition>
      </div>
      <div class="mt-6 flex justify-end items-center gap-4">
        <button
          @click="prevSlide"
          class="w-10 h-10 rounded-full border border-black flex items-center justify-center hover:bg-gray-100 transition"
        >
          ←
        </button>
        <span class="text-sm font-medium text-gray-700 w-16 text-center">
          {{
            currentIndex + 1 < 10 ? "0" + (currentIndex + 1) : currentIndex + 1
          }}/{{ slides.length < 10 ? "0" + slides.length : slides.length }}
        </span>
        <button
          @click="nextSlide"
          class="w-10 h-10 rounded-full bg-black text-white flex items-center justify-center hover:opacity-90 transition"
        >
          →
        </button>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref } from "vue";

const slides = [
  "We Are has a solid team who have been working together for more than 20 years, this will ensure continuous development for your system & application.",
  "In-house CMS & framework named Muntilan V.3.1, which have been developed since 2015 and have been proven in dozens of applications.",
  "We Are has been providing Managed Service for companies in various industries.",
  "We Are is constantly learning and applying our knowledge and technology to provide the best service for our clients.",
];

const currentIndex = ref(0);

function nextSlide() {
  currentIndex.value = (currentIndex.value + 1) % slides.length;
}

function prevSlide() {
  currentIndex.value = (currentIndex.value - 1 + slides.length) % slides.length;
}
</script>

<style scoped>
.fade-slide-enter-active,
.fade-slide-leave-active {
  transition: all 0.5s ease;
}
.fade-slide-enter-from {
  opacity: 0;
  transform: translateY(10px);
}
.fade-slide-leave-to {
  opacity: 0;
  transform: translateY(-10px);
}
</style>
