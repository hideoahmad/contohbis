<script setup>
import Navbar from "../components/Navbar.vue";
import Footer from "../components/Footer.vue";
import Home from "../components/Home.vue";
import Services from "../components/Services.vue";
import Portofolio from "../components/Portofolio.vue";
import Client from "../components/Client.vue";
import WithUs from "../components/WithUs.vue";
import Ready from "../components/ready.vue";
</script>

<template>
  <Navbar />
  <Home />
  <section id="services"><Services /></section>
  <section id="portofolio"><Portofolio /></section>
  <Client />
  <WithUs />
  <Ready />
  <section id="contact"><Footer /></section>
</template>
