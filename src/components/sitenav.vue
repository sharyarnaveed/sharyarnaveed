<script setup>
import { RouterLink } from "vue-router";
import { EMAIL } from "../data";

const links = [
  { label: "experience", to: { path: "/", hash: "#experience" } },
  { label: "work", to: { path: "/", hash: "#work" } },
  { label: "about", to: { path: "/", hash: "#about" } },
  { label: "let's talk", to: { path: "/", hash: "#contact" } },
  { label: "playground", to: { path: "/projects" } },
];
</script>

<template>
  <header class="rail">
    <div class="rail__top">
      <RouterLink to="/" class="rail__mark" aria-label="Home">s.n</RouterLink>
      <nav aria-label="Main">
        <ul class="rail__links">
          <li v-for="l in links" :key="l.label">
            <RouterLink :to="l.to">{{ l.label }}</RouterLink>
          </li>
        </ul>
      </nav>
      <a class="pill" href="/Sharyar_Naveed.pdf" target="_blank" rel="noopener">resume ↗</a>
    </div>

    <div class="rail__bottom">
      <p class="mono muted rail__hint">write to me</p>
      <a class="link rail__email" :href="`mailto:${EMAIL}`">{{ EMAIL }}</a>
    </div>
  </header>
</template>

<style scoped>
.rail {
  position: sticky;
  top: 0;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  height: 100vh;
  padding: 2.5rem 1.5rem 2.5rem 0;
}

.rail__mark {
  display: block;
  font-size: 1.25rem;
  font-weight: 600;
  letter-spacing: -0.03em;
  margin-bottom: 2rem;
}

.rail__links {
  display: grid;
  gap: 0.55rem;
  margin-bottom: 1.5rem;
  color: var(--muted);
  font-size: 0.9rem;
}

.rail__links a:hover,
.rail__links a.router-link-exact-active[href="/projects"] {
  color: var(--fg);
}

.rail__hint {
  font-size: 0.75rem;
  margin-bottom: 0.35rem;
}

.rail__email {
  font-size: 0.8rem;
  word-break: break-all;
}

/* below the 3-column layout: a simple top bar */
@media (max-width: 1023px) {
  .rail {
    position: static;
    height: auto;
    padding: 1.75rem 0 0;
  }

  .rail__top {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0.75rem 1.25rem;
  }

  .rail__mark {
    margin: 0 auto 0 0;
  }

  .rail__links {
    display: flex;
    gap: 1rem;
    margin: 0;
  }

  .rail__links li:nth-child(n + 3):not(:last-child) {
    display: none;
  }

  .rail__bottom {
    display: none;
  }
}
</style>
