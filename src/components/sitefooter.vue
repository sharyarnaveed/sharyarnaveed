<script setup>
import { socials } from "../data";
import { useClock } from "../composables/useClock";

const time = useClock();

const toTop = () => window.scrollTo({ top: 0, behavior: "smooth" });
</script>

<template>
  <footer class="foot">
    <div class="foot__row">
      <span>© {{ new Date().getFullYear() }} sharyar naveed</span>
      <button type="button" class="foot__top" @click="toTop">back to top ↑</button>
    </div>
    <div class="foot__row">
      <span class="mono">islamabad, pk · {{ time }} pkt</span>
      <ul class="foot__links">
        <li v-for="s in socials" :key="s.label">
          <a :href="s.href" target="_blank" rel="noopener">{{ s.label }}</a>
        </li>
      </ul>
    </div>
  </footer>
</template>

<style scoped>
.foot {
  display: grid;
  gap: 0.6rem;
  margin-top: 6rem;
  padding-block: 2rem 3rem;
  border-top: 1px solid var(--line);
  color: var(--muted);
  font-size: 0.85rem;
}

.foot__row {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 0.5rem 1rem;
}

.foot__links {
  display: flex;
  gap: 1rem;
}

.foot a:hover,
.foot__top:hover {
  color: var(--fg);
}

.foot__top {
  font: inherit;
  color: inherit;
  background: none;
  border: 0;
  padding: 0;
  cursor: pointer;
}
</style>
