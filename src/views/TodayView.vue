<script setup>
import { computed } from 'vue'
import { useRubesStore } from '../composables/useRubesStore'

const { activeGoals, toggleToday, isDoneToday } = useRubesStore()

const completedCount = computed(
  () => activeGoals.value.filter((g) => isDoneToday(g.id)).length
)

const progressPercent = computed(() => {
  if (activeGoals.value.length === 0) return 0
  return Math.round((completedCount.value / activeGoals.value.length) * 100)
})
</script>

<template>
  <section class="today-view">
    <h2>Today</h2>

    <div v-if="activeGoals.length === 0" class="empty">
      Nothing scheduled yet. Switch to <strong>Goals</strong> to add a yearly goal and its daily action.
    </div>

    <template v-else>
      <div class="progress-wrap">
        <div class="progress-bar" :style="{ width: progressPercent + '%' }"></div>
      </div>
      <p class="progress-text">
        {{ completedCount }} / {{ activeGoals.length }} done ({{ progressPercent }}%)
      </p>

      <ul class="task-list">
        <li
          v-for="goal in activeGoals"
          :key="goal.id"
          class="task-row"
          :class="{ done: isDoneToday(goal.id) }"
          @click="toggleToday(goal.id)"
        >
          <input
            type="checkbox"
            :checked="isDoneToday(goal.id)"
            @click.stop="toggleToday(goal.id)"
          />
          <div>
            <div class="action">{{ goal.dailyAction }}</div>
            <div class="parent-goal">{{ goal.title }}</div>
          </div>
        </li>
      </ul>
    </template>
  </section>
</template>

<style scoped>
.progress-wrap {
  width: 100%;
  height: 10px;
  background: #eee;
  border-radius: 999px;
  overflow: hidden;
  margin-bottom: 0.4rem;
}

.progress-bar {
  height: 100%;
  background: #42b883;
  transition: width 0.25s ease;
}

.progress-text {
  font-size: 0.9rem;
  color: #555;
  margin-top: 0;
}

.task-list {
  list-style: none;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
}

.task-row {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.85rem 1rem;
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  cursor: pointer;
}

.task-row.done .action {
  text-decoration: line-through;
  color: #888;
}

.action {
  font-weight: 600;
}

.parent-goal {
  font-size: 0.85rem;
  color: #666;
}

.empty {
  color: #666;
}
</style>
