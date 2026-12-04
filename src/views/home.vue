<script setup>
import { reactive } from "vue";
import { RouterLink } from "vue-router";
import { EMAIL, achievements, education, experience, projects, socials, stats, tools } from "../data";

const broken = reactive(new Set());
</script>

<template>
  <section class="intro rise">
    <img class="intro__avatar" src="/avatar.jpg" alt="Portrait of Sharyar Naveed" width="72" height="72" />
    <h1 class="intro__title">hey, i'm sharyar.</h1>
    <p class="intro__lede">
      AI and software engineer in Islamabad, Pakistan. I build production web apps
      and AI products, from LLM agents with tool calling to fine tuned models and
      semantic search, mostly in TypeScript, Python and PostgreSQL.
    </p>
    <div class="intro__actions">
      <a class="btn" :href="`mailto:${EMAIL}`">let's talk ↗</a>
    </div>
  </section>

  <section id="experience" class="section rise" style="--d: 0.08s">
    <h2 class="label">experience</h2>
    <ul class="jobs">
      <li v-for="j in experience" :key="j.company" class="job">
        <div class="proj__head">
          <h3 class="proj__title">{{ j.company }}</h3>
          <span class="mono muted job__dates">{{ j.dates }}</span>
        </div>
        <p class="proj__role muted">{{ j.role }} · {{ j.type }}</p>
        <p class="proj__summary">{{ j.summary }}</p>
        <p class="proj__stack mono muted">{{ j.stack.join(" · ") }}</p>
      </li>
    </ul>
  </section>

  <section id="work" class="section">
    <h2 class="label">selected work</h2>
    <ul class="work">
      <li v-for="p in projects" :key="p.title" class="proj">
        <div class="proj__thumb" aria-hidden="true">
          <img
            v-if="p.image && !broken.has(p.title)"
            :src="p.image"
            alt=""
            loading="lazy"
            @error="broken.add(p.title)"
          />
          <span v-else>{{ p.title.charAt(0) }}</span>
        </div>
        <div class="proj__body">
          <div class="proj__head">
            <h3 class="proj__title">
              <a v-if="p.live || p.github" :href="p.live || p.github" target="_blank" rel="noopener">
                {{ p.title }} <span class="arrow">↗</span>
              </a>
              <template v-else>{{ p.title }}</template>
            </h3>
            <span class="mono muted">{{ p.year }}</span>
          </div>
          <p class="proj__role muted">{{ p.role }}</p>
          <p class="proj__summary">{{ p.summary }}</p>
          <p class="proj__stack mono muted">
            {{ p.stack.join(" · ") }}
            <template v-if="p.github && p.live">
              · <a :href="p.github" target="_blank" rel="noopener">source ↗</a>
            </template>
          </p>
        </div>
      </li>
    </ul>
    <RouterLink to="/projects" class="more">everything else on github →</RouterLink>
  </section>

  <section id="about" class="section">
    <h2 class="label">a little more</h2>
    <p>
      Around three years of shipping production software for clients in the US and
      Europe. I like owning a feature from architecture through deployment, whether
      that's an agent workflow, a payments integration or a calm, fast UI.
    </p>
    <ul class="stats">
      <li v-for="s in stats" :key="s.label">
        <strong>{{ s.value }}</strong>
        <span class="muted">{{ s.label }}</span>
      </li>
    </ul>
    <dl class="facts">
      <div class="facts__row">
        <dt class="mono muted">education</dt>
        <dd>
          {{ education.degree }} · {{ education.dates }}
          <span class="muted facts__sub">{{ education.school }}</span>
        </dd>
      </div>
      <div v-for="a in achievements" :key="a.title" class="facts__row">
        <dt class="mono muted">award</dt>
        <dd>
          {{ a.title }}
          <span class="muted facts__sub">{{ a.detail }}</span>
        </dd>
      </div>
    </dl>
  </section>

  <section class="section">
    <h2 class="label">tools</h2>
    <dl class="tools">
      <div v-for="g in tools" :key="g.label" class="tools__row">
        <dt class="mono muted">{{ g.label }}</dt>
        <dd>{{ g.items.join(" · ") }}</dd>
      </div>
    </dl>
  </section>

  <section id="contact" class="section">
    <h2 class="label">say hi</h2>
    <p>
      Got an idea, a weird bug or a deadline? Send it over, I usually reply within a
      day.
    </p>
    <p class="contact">
      <a class="link" :href="`mailto:${EMAIL}`">{{ EMAIL }}</a>
      <template v-for="s in socials" :key="s.label">
        <span class="muted"> · </span>
        <a class="link" :href="s.href" target="_blank" rel="noopener">{{ s.label }}</a>
      </template>
    </p>
  </section>
</template>

<style scoped>
.intro {
  padding-top: 2.5rem;
}

.intro__avatar {
  width: 72px;
  height: 72px;
  border-radius: 50%;
  object-fit: cover;
  margin-bottom: 1.5rem;
}

.intro__title {
  font-size: clamp(1.75rem, 5vw, 2.25rem);
  font-weight: 600;
  letter-spacing: -0.035em;
  line-height: 1.1;
}

.intro__lede {
  margin-top: 1rem;
  max-width: 34rem;
  color: var(--muted);
  font-size: 1.05rem;
}

.intro__actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 1rem 1.5rem;
  margin-top: 1.75rem;
}


/* work */
.work {
  display: grid;
  gap: 0.25rem;
}

.proj {
  display: grid;
  grid-template-columns: 44px 1fr;
  gap: 1rem;
  padding: 1rem;
  margin-inline: -1rem;
  border-radius: 12px;
  transition: background-color 0.2s;
}

.proj:hover {
  background: var(--hover);
}

.proj__thumb {
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  overflow: hidden;
  border-radius: 10px;
  background: var(--fg);
  color: var(--bg);
  font-weight: 600;
}

.proj__thumb img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.proj__head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 1rem;
}

.proj__title {
  font-size: 1rem;
  font-weight: 600;
  letter-spacing: -0.01em;
}

.arrow {
  display: inline-block;
  color: var(--muted);
  transition: transform 0.2s;
}

.proj__title a:hover .arrow {
  transform: translate(2px, -2px);
  color: var(--fg);
}

.proj__role {
  font-size: 0.875rem;
}

.proj__summary {
  margin-top: 0.5rem;
  font-size: 0.95rem;
}

.proj__stack {
  margin-top: 0.5rem;
  font-size: 0.75rem;
}

.proj__stack a {
  text-decoration: underline;
  text-underline-offset: 2px;
}

.more {
  display: inline-block;
  margin-top: 1.25rem;
  color: var(--muted);
  font-size: 0.9rem;
}

.more:hover {
  color: var(--fg);
}

/* about */
.stats {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1rem;
  margin-top: 1.75rem;
}

.stats li {
  display: grid;
  gap: 0.15rem;
}

.stats strong {
  font-size: 1.5rem;
  font-weight: 600;
  letter-spacing: -0.03em;
}

.stats span {
  font-size: 0.85rem;
}

/* experience */
.jobs {
  display: grid;
  gap: 2rem;
}

.job__dates {
  flex-shrink: 0;
  font-size: 0.8rem;
}

/* facts */
.facts {
  display: grid;
  gap: 1rem;
  margin-top: 2rem;
}

.facts__sub {
  display: block;
  font-size: 0.875rem;
}

/* tools */
.tools {
  display: grid;
  gap: 0.7rem;
}

.facts__row,
.tools__row {
  display: grid;
  grid-template-columns: 6.5rem 1fr;
  gap: 1rem;
  font-size: 0.95rem;
}

.tools__row dt,
.facts__row dt {
  font-size: 0.8rem;
  padding-top: 0.15rem;
}

/* contact */
.contact {
  margin-top: 1rem;
}

@media (max-width: 480px) {
  .facts__row,
  .tools__row {
    grid-template-columns: 1fr;
    gap: 0.1rem;
  }
}
</style>
