<script setup>
import { RouterView } from "vue-router";
import sitenav from "./components/sitenav.vue";
import siterail from "./components/siterail.vue";
import sitefooter from "./components/sitefooter.vue";
</script>

<template>
  <a class="skip" href="#main">skip to content</a>
  <div class="layout">
    <sitenav />
    <div class="column">
      <main id="main">
        <RouterView />
      </main>
      <sitefooter />
    </div>
    <siterail />
  </div>
</template>
