<template>
  <section class="">
    <div
      class="relative w-full max-w-[1496px] mx-auto px-4 py-13 text-white bg-gradient-to-br from-blue-800 to-blue-600"
    >
      <img
        src="../assets/bunga.png"
        alt="Bunga Kiri"
        class="absolute top-0 left-0 w-70 opacity-100"
      />
      <img
        src="../assets/bunga2.png"
        alt="Bunga Kanan"
        class="absolute bottom-0 right-0 w-60 opacity-100"
      />

      <div class="relative z-10">
        <h2 class="text-3xl md:text-5xl font-bold text-center mb-8">
          Our best portfolio
        </h2>

        <div
          class="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-10 max-w-[1000px] mx-auto"
        >
          <div
            v-for="item in portfolio"
            :key="item.title"
            class="flex flex-col items-start text-left w-full max-w-[500px] mx-auto"
          >
            <div class="w-full aspect-video overflow-hidden rounded-xl">
              <img
                :src="item.image"
                alt="image"
                class="w-full h-full object-cover object-center"
              />
            </div>

            <div class="flex flex-col justify-start space-y-2 w-full px-2 mt-4">
              <div class="text-sm opacity-80">{{ item.type }}</div>
              <h3 class="text-lg md:text-xl font-bold">{{ item.title }}</h3>
              <p class="text-sm opacity-80">{{ item.description }}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
const kommuImg = new URL("../assets/kommu.png", import.meta.url).href;
const cikalImg = new URL("../assets/cikals.png", import.meta.url).href;
const joolaanImg = new URL("../assets/joolaan.png", import.meta.url).href;
const credibookImg = new URL("../assets/credibook.png", import.meta.url).href;

const portfolio = [
  {
    title: "Kommu – Traceability Goods Blockchain",
    type: "Branding, UI/UX Design, and Mobile Development",
    description:
      "kommu is blockchain-based application is an attraction in itself, because farmers can earn internationally-based income. In addition, kommu strongly prioritizes fair trade so that end consumers can be more valued like farmers who get more tips.",
    image: kommuImg,
  },
  {
    title: "Cikal School – Community and Shuttle",
    type: "UI/UX Design, and Website Development",
    description:
      "The Cikal Parent Community website is a digital platform designed to strengthen collaboration between parents and the school in supporting the holistic development of children. It serves as a central hub for information, communication.",
    image: cikalImg,
  },
  {
    title: "Joolaan – B2B Commerce for Reseller",
    type: "Branding, UI/UX Design, and Mobile Development",
    description:
      "Jooalan is a digital platform developed to support local entrepreneurs and small businesses by providing an easy-to-use online storefront solution. The project aims to empower sellers to showcase and sell their products",
    image: joolaanImg,
  },
  {
    title: "CrediBook – Bookkeeping Cashflow",
    type: "Branding, UI/UX Design, and Mobile Development",
    description:
      "CrediBook is a digital bookkeeping and inventory management platform designed to help small and medium-sized businesses (SMEs) in Indonesia manage their finances more efficiently. The app enables users to record transactions, track receivables.",
    image: credibookImg,
  },
];
</script>

<style scoped>
img {
  transition: transform 0.3s ease-in-out;
}
img:hover {
  transform: scale(1.03);
}
</style>
