<template>
  <section
    class="max-w-6xl mx-auto px-13 py-7 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
  >
    <div class="space-y-8">
      <h1
        class="text-secondary-dark font-display font-semibold leading-none lg:text-6xl text-[40px]"
      >
        We design, build, and<br />
        manage your digital world.
      </h1>
      <p
        class="font-body leading-relax text-secondary-normal lg:text-lg text-md"
      >
        With over a decade of experience across diverse industries, we offer
        creative digital solutions to help you achieve your goals.
      </p>
      <button
        class="bg-blue-800 text-white px-6 py-3 rounded-full font-semibold hover:bg-blue-700 transition w-fit"
      >
        Work with us →
      </button>
    </div>

    <div class="flex flex-col gap-8 items-center">
      <div class="flex items-start gap-6">
        <div class="relative w-[220px]">
          <img
            src="../assets/orang.png"
            alt="Gambar Tim"
            class="w-full h-auto"
          />
          <img
            src="../assets/arrow.png"
            alt="Up Arrow"
            class="absolute -top-4 left-38 -translate-x-1/2 w-20"
          />
        </div>

        <div class="bg-gray-100 p-8 rounded-2xl shadow-md w-[260px]">
          <h2 class="text-5xl font-bold text-blue-800 leading-none">150+</h2>
          <p class="text-sm text-gray-600 mt-2">
            active projects that we work with, trust us very much, and still
            scale up.
          </p>
          <div class="h-1 bg-black mt-4 rounded-full overflow-hidden">
            <div class="w-3/4 h-full bg-gray-300"></div>
          </div>
        </div>
      </div>

      <div
        class="relative bg-blue-900 text-white px-6 sm:px-8 py-6 rounded-2xl flex justify-between items-center w-full max-w-[500px] shadow-md overflow-hidden min-h-[100px]"
      >
        <img
          src="../assets/layyer.png"
          alt="Background Decoration"
          class="absolute top-0 left-0 w-full h-full object-cover opacity-40 z-0"
        />

        <div class="z-10">
          <div class="flex items-center gap-3 mb-1">
            <div class="w-10 h-0.5 bg-white"></div>
            <p class="text-sm font-medium">24/7</p>
          </div>

          <h3 class="text-sm sm:text-base font-semibold leading-snug">
            Super reliable and<br />
            always active
          </h3>
        </div>

        <img
          src="../assets/browser.png"
          alt="Browser Icon"
          class="w-10 h-10 sm:w-12 sm:h-12 z-10"
        />
      </div>
    </div>
  </section>
</template>
