<template>
  <section id="services" class="py-12 bg-white">
    <div
      class="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-start px-4 mb-10"
    >
      <div class="w-full md:w-1/2">
        <h2 class="text-2xl font-bold text-gray-800">Best services</h2>
      </div>
      <div class="w-full md:w-1/2 mt-4 md:mt-0">
        <p class="text-sm text-gray-500 text-left md:text-right">
          Cultural Power is the advantage we create for our clients, helping
          them harness cultural forces to fuel desire, drive demand and deliver
          business growth.
        </p>
      </div>
    </div>

    <TransitionGroup
      name="card-fade"
      tag="div"
      class="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 px-4"
    >
      <RouterLink
        v-for="(service, index) in services"
        :key="service.title"
        :to="service.link"
        class="relative rounded-4xl p-6 text-gray-700 shadow-md overflow-hidden w-full h-[305px] flex flex-col justify-between transform transition duration-500 hover:scale-[1.02] hover:shadow-xl cursor-pointer"
        :class="service.bgcolor ? 'text-white' : ''"
        :style="{
          backgroundColor: service.bgcolor ? service.bgcolor : '#f9f9f9',
          transitionDelay: `${index * 150}ms`,
        }"
      >
        <img
          :src="bgImage"
          alt="bg"
          class="absolute inset-0 w-full h-full object-cover opacity-100 pointer-events-none"
        />
        <div class="relative z-10 flex flex-col h-full justify-between">
          <div>
            <img
              :src="service.icon"
              alt="icon"
              class="w-10 h-10 mb-4"
              :class="
                service.title === 'Development'
                  ? 'filter invert brightness-0 saturate-100'
                  : ''
              "
            />
            <h3
              class="text-2xl font-bold mb-2"
              :class="service.bgcolor ? 'text-white' : 'text-blue-700'"
            >
              {{ service.title }}
            </h3>
            <p class="text-sm md:text-base leading-relaxed">
              {{ service.description }}
            </p>
          </div>
          <div
            class="text-sm font-medium inline-flex items-center gap-1"
            :class="service.bgcolor ? 'text-white' : 'text-blue-600'"
          >
            Learn More
            <svg
              class="w-4 h-4"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="M17 8l4 4m0 0l-4 4m4-4H3"
              />
            </svg>
          </div>
        </div>
      </RouterLink>
    </TransitionGroup>
  </section>
</template>

<script setup>
import { RouterLink } from "vue-router";
import bgImage from "../assets/coba.png";
import artIcon from "../assets/art.svg";
import codeIcon from "../assets/code.svg";
import growthIcon from "../assets/growth.svg";

const services = [
  {
    title: "Design",
    description:
      "UX design, UX design, interactive prototype, interaction design and design systems.",
    icon: artIcon,
    link: "/design",
  },
  {
    title: "Development",
    bgcolor: "#0347b5",
    description:
      "Web development, mobile development, development operations, and quality assurance.",
    icon: codeIcon,
    link: "/development",
  },
  {
    title: "Managed Service",
    description:
      "Service support for app, network & systems integration, and also metric tracking & analysis.",
    icon: growthIcon,
    link: "/managed-service",
  },
];
</script>

<style scoped>
.card-fade-enter-active {
  transition: all 0.6s ease;
}
.card-fade-leave-active {
  transition: all 0.3s ease;
  opacity: 0;
  transform: translateY(10px);
}
.card-fade-enter-from {
  opacity: 0;
  transform: translateY(30px);
}
.card-fade-enter-to {
  opacity: 1;
  transform: translateY(0);
}
</style>
