<script setup>

import { ref } from 'vue';
import { useRubesStore } from '@/composables/useRubesStore';

const { state, addGoal } = useRubesStore();

const title = ref('');
const category = ref('Busywork');
const dailyAction = ref('');

const handleSubmit = () => {
  if (!title.value.trim() || !dailyAction.value.trim()) return
  addGoal(title.value.trim(), category.value, dailyAction.value.trim())
  title.value = ''
  category.value = 'Busywork'
  dailyAction.value = ''
}

</script>

<template>
    <section class="goals-view">
    <h2>Yearly Goals</h2>

    <form @submit.prevent="handleSubmit" class="goal-form">
      <input
        v-model="title"
        type="text"
        placeholder="Yearly goal (e.g. Run a half marathon)"
        required
      />
      <select v-model="category">
        <option>Relationships</option>
        <option>Understanding</option>
        <option>Busywork</option>
        <option>Exercise</option>
        <option>Self, Spirituality</option>
      </select>
      <input
        v-model="dailyAction"
        type="text"
        placeholder="Daily system (e.g. Run or walk 20 mins)"
        required
      />
      <button type="submit">Add Goal</button>
    </form>

    <div v-if="state.goals.length === 0" class="empty">
      No yearly goals yet. Add your first one above!
    </div>

    <ul v-else class="goal-list">
      <li v-for="goal in state.goals" :key="goal.id" class="goal-card">
        <span class="badge">{{ goal.category }}</span>
        <h3>{{ goal.title }}</h3>
        <p><strong>Daily:</strong> {{ goal.dailyAction }}</p>
      </li>
    </ul>
  </section>
</template>

<style scoped>
.goal-form {
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
  margin-bottom: 1.5rem;
}

input, select, button {
  padding: 0.65rem;
  font-size: 1rem;
  border-radius: 6px;
  border: 1px solid #ccc;
}

button {
  background: #2c3e50;
  color: white;
  border: none;
  cursor: pointer;
}

.goal-list {
  list-style: none;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.goal-card {
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  padding: 1rem;
}

.badge {
  font-size: 0.75rem;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: #555;
}

h3 {
  margin: 0.25rem 0;
}

.empty {
  color: #666;
  font-style: italic;
}
</style>