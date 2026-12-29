<script setup>
import { ref } from 'vue'
import TodayView from './views/TodayView.vue'
import GoalsView from './views/GoalsView.vue'

const activeTab = ref('today')
</script>

<template>
  <main class="app">
    <header>
      <h1>RUBES</h1>
      <nav>
        <button
          :class="{ active: activeTab === 'today' }"
          @click="activeTab = 'today'"
        >
          Today
        </button>
        <button
          :class="{ active: activeTab === 'goals' }"
          @click="activeTab = 'goals'"
        >
          Goals
        </button>
      </nav>
    </header>

    <TodayView v-if="activeTab === 'today'" />
    <GoalsView v-else />
  </main>
</template>

<style scoped>
.app {
  max-width: 600px;
  margin: 0 auto;
  padding: 1.5rem 1rem;
  font-family: system-ui, -apple-system, sans-serif;
}

header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1.5rem;
  border-bottom: 1px solid #eee;
  padding-bottom: 0.75rem;
}

h1 {
  margin: 0;
  font-size: 1.4rem;
  letter-spacing: 0.08em;
}

nav {
  display: flex;
  gap: 0.5rem;
}

nav button {
  padding: 0.45rem 0.9rem;
  border: 1px solid #ccc;
  background: white;
  border-radius: 6px;
  cursor: pointer;
}

nav button.active {
  background: #42b883;
  color: white;
  border-color: #42b883;
}
</style>
