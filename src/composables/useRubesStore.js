import { ref, watch, computed } from 'vue'

const STORAGE_KEY = 'rubes_data_v1'

const load = () => {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || { goals: [], logs: {} }
  } catch {
    return { goals: [], logs: {} }
  }
}

const state = ref(load())

watch(
  state,
  (val) => localStorage.setItem(STORAGE_KEY, JSON.stringify(val)),
  { deep: true }
)

export function useRubesStore() {
  const addGoal = (title, category, dailyAction) => {
    state.value.goals.push({
      id: crypto.randomUUID(),
      title,
      category,
      dailyAction, // e.g., "30 min coding"
      createdAt: new Date().toISOString().slice(0, 10),
      modifiedAt: new Date().toISOString().slice(0, 10),
      deleted: false,
    })
  }

  const modifyGoal = (newTitle, newCategory, newDailyAction, goalId) => {
    const goal = state.value.goals.find((goal) => goal.id === goalId)
    if (goal) {
      goal.title = newTitle
      goal.category = newCategory
      goal.dailyAction = newDailyAction
      goal.modifiedAt = new Date().toISOString().slice(0, 10)
    }
  }

  const deleteGoal = (goalId) => {
    const goal = state.value.goals.find((goal) => goal.id === goalId)
    if (goal) {
      goal.deleted = true
      goal.modifiedAt = new Date().toISOString().slice(0, 10)
    }
  }

  const activeGoals = computed(() => state.value.goals.filter((goal) => !goal.deleted))

  const toggleToday = (goalId) => {
    const today = new Date().toISOString().slice(0, 10)
    if (!state.value.logs[today]) state.value.logs[today] = {}
    state.value.logs[today][goalId] = !state.value.logs[today][goalId]
  }

  const isDoneToday = (goalId) => {
    const today = new Date().toISOString().slice(0, 10)
    return !!state.value.logs[today]?.[goalId]
  }

  return { 
    state, activeGoals, addGoal, modifyGoal, deleteGoal, toggleToday, isDoneToday }
}
