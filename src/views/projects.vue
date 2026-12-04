<script setup>
import { computed, onMounted, ref } from "vue";
import { GITHUB_USER } from "../data";

const repos = ref([]);
const loading = ref(true);
const error = ref("");

const sorted = computed(() =>
  [...repos.value]
    .filter((r) => !r.fork)
    .sort(
      (a, b) =>
        b.stargazers_count - a.stargazers_count ||
        new Date(b.pushed_at) - new Date(a.pushed_at)
    )
);

const year = (d) => new Date(d).getFullYear();

const fetchRepos = async () => {
  loading.value = true;
  error.value = "";
  try {
    const res = await fetch(
      `https://api.github.com/users/${GITHUB_USER}/repos?type=owner&sort=pushed&per_page=100`,
      { headers: { Accept: "application/vnd.github+json" } }
    );
    if (!res.ok) throw new Error("Couldn't reach GitHub right now.");
    repos.value = await res.json();
  } catch (err) {
    error.value = err instanceof Error ? err.message : "Something went wrong.";
  } finally {
    loading.value = false;
  }
};

onMounted(fetchRepos);
</script>

<template>
  <section class="intro rise">
    <h1 class="title">playground</h1>
    <p class="muted">
      Everything else, pulled live from
      <a class="link" :href="`https://github.com/${GITHUB_USER}`" target="_blank" rel="noopener">
        github.com/{{ GITHUB_USER }}</a>.
    </p>
  </section>

  <section class="section rise" style="--d: 0.08s">
    <p v-if="loading" class="muted">loading repositories…</p>

    <div v-else-if="error" class="state">
      <p class="muted">{{ error }}</p>
      <button class="btn" type="button" @click="fetchRepos">try again</button>
    </div>

    <ul v-else class="repos">
      <li v-for="r in sorted" :key="r.id">
        <a class="repo" :href="r.homepage || r.html_url" target="_blank" rel="noopener">
          <div class="repo__head">
            <span class="repo__name">{{ r.name }} <span class="muted">↗</span></span>
            <span class="mono muted">{{ year(r.pushed_at) }}</span>
          </div>
          <p v-if="r.description" class="repo__desc">{{ r.description }}</p>
          <p class="mono muted repo__meta">
            <span v-if="r.language">{{ r.language.toLowerCase() }}</span>
            <span v-if="r.stargazers_count">★ {{ r.stargazers_count }}</span>
          </p>
        </a>
      </li>
    </ul>
  </section>
</template>

<style scoped>
.intro {
  padding-top: 2.5rem;
}

.title {
  font-size: clamp(1.75rem, 5vw, 2.25rem);
  font-weight: 600;
  letter-spacing: -0.035em;
  margin-bottom: 0.75rem;
}

.repos {
  display: grid;
  gap: 0.25rem;
}

.repo {
  display: block;
  padding: 1rem;
  margin-inline: -1rem;
  border-radius: 12px;
  transition: background-color 0.2s;
}

.repo:hover {
  background: var(--hover);
}

.repo__head {
  display: flex;
  justify-content: space-between;
  gap: 1rem;
}

.repo__name {
  font-weight: 600;
  overflow-wrap: anywhere;
}

.repo__desc {
  margin-top: 0.35rem;
  font-size: 0.95rem;
}

.repo__meta {
  display: flex;
  gap: 1rem;
  margin-top: 0.4rem;
  font-size: 0.75rem;
}

.state {
  display: grid;
  justify-items: start;
  gap: 1rem;
}
</style>
