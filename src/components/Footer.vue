<template>
  <footer class="bg-[#F9F9F9] text-gray-700 w-full overflow-hidden">
    <div class="max-w-6xl mx-auto px-4 py-16">
      <div class="grid md:grid-cols-2 gap-10 md:gap-16">
        <div class="space-y-4">
          <img src="../assets/logo1.svg" alt="Logo" class="h-16 w-auto" />
          <p class="text-gray-500 text-md max-w-xs">
            We design, build, and manage your digital world.
          </p>
        </div>

        <div
          class="flex flex-col md:flex-row justify-between md:items-start items-start md:pl-8 w-full"
        >
          <div class="mb-8 md:mb-0 md:mr-12">
            <h4 class="font-semibold text-black mb-4">Navigation</h4>
            <ul class="space-y-2 text-sm text-gray-500">
              <li><a href="#" class="hover:text-black">Service</a></li>
              <li><a href="#" class="hover:text-black">About</a></li>
              <li><a href="#" class="hover:text-black">Contact</a></li>
            </ul>
          </div>

          <div>
            <h4 class="font-semibold text-black mb-4">Contact</h4>
            <div class="space-y-3 text-sm text-gray-500">
              <a
                href="https://wa.me/6281234567890"
                class="inline-flex items-center gap-2 bg-blue-700 text-white px-7 py-3 rounded-full hover:bg-blue-800"
              >
                <img src="../assets/wa.png" alt="WhatsApp" class="h-4 w-4" />
                Contact us now!
              </a>
              <div class="flex items-center gap-2">
                <img src="../assets/email.svg" alt="Email" class="h-4 w-4" />
                info@pentaiotadigital.com
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="border-t border-gray-200">
      <div
        class="max-w-6xl mx-auto py-6 px-4 text-center text-xs text-gray-400 space-x-4"
      >
        <span>© 2025 Penta Iota Digital</span>
        <a href="#" class="hover:text-gray-600">Terms of Service</a>
        <a href="#" class="hover:text-gray-600">Privacy Policy</a>
        <a href="#" class="hover:text-gray-600">Sitemap</a>
        <a href="#" class="hover:text-gray-600">Privacy Choices</a>
        <a href="#" class="hover:text-gray-600">FAQs</a>
      </div>
    </div>
  </footer>
</template>
