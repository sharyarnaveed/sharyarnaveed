<script setup>
import { socials } from "../data";
import { useClock } from "../composables/useClock";
import socialicon from "./socialicon.vue";

const time = useClock();
</script>

<template>
  <aside class="rail" aria-label="Location and links">
    <p class="rail__where">
      <span class="muted">islamabad, pk</span> · <span class="mono">{{ time }} pkt</span>
    </p>

    <ul class="rail__socials">
      <li v-for="s in socials" :key="s.label">
        <a :href="s.href" target="_blank" rel="noopener">
          <span>{{ s.label }}</span>
          <i class="rail__icon"><socialicon :name="s.label" /></i>
        </a>
      </li>
    </ul>
  </aside>
</template>

<style scoped>
.rail {
  position: sticky;
  top: 0;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  align-items: flex-end;
  height: 100vh;
  padding: 2.5rem 0 2.5rem 1.5rem;
  font-size: 0.8rem;
}

.rail__where {
  white-space: nowrap;
}

.rail__socials {
  display: grid;
  gap: 0.6rem;
  justify-items: end;
}

.rail__socials a {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  color: var(--muted);
}

.rail__socials a:hover {
  color: var(--fg);
}

.rail__icon {
  display: grid;
  place-items: center;
  width: 36px;
  height: 36px;
  border: 1px solid var(--line);
  border-radius: 8px;
  background: var(--bg);
  color: var(--fg);
  transition: border-color 0.15s;
}

.rail__socials a:hover .rail__icon {
  border-color: var(--muted);
}

@media (max-width: 1023px) {
  .rail {
    display: none;
  }
}
</style>
