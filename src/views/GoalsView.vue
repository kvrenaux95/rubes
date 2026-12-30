<script setup>
import { ref } from 'vue';
import { useRubesStore } from '@/composables/useRubesStore';

const { state, activeGoals, addGoal, modifyGoal, deleteGoal } = useRubesStore();

const title = ref('');
const category = ref('Busywork');
const dailyAction = ref('');
const editingId = ref(null);

const resetForm = () => {
  title.value = '';
  category.value = 'Busywork';
  dailyAction.value = '';
  editingId.value = null;
};

const startEdit = (goal) => {
  editingId.value = goal.id;
  title.value = goal.title;
  category.value = goal.category;
  dailyAction.value = goal.dailyAction;
};

const handleSubmit = () => {
  if (!title.value.trim() || !dailyAction.value.trim()) return;

  if (editingId.value) {
    modifyGoal(
      title.value.trim(),
      category.value,
      dailyAction.value.trim(),
      editingId.value
    );
  } else {
    addGoal(title.value.trim(), category.value, dailyAction.value.trim());
  }

  resetForm();
};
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
      <div class="form-actions">
        <button type="submit">
          {{ editingId ? 'Save Changes' : 'Add Goal' }}
        </button>
        <button
          v-if="editingId"
          type="button"
          class="cancel-btn"
          @click="resetForm"
        >
          Cancel
        </button>
      </div>
    </form>

    <div v-if="activeGoals.length === 0" class="empty">
      No yearly goals yet. Add your first one above!
    </div>

    <ul v-else class="goal-list">
      <li
        v-for="goal in activeGoals"
        :key="goal.id"
        class="goal-card"
        :class="{ editing: editingId === goal.id }"
      >
        <button
          type="button"
          class="icon-btn"
          title="Edit goal"
          aria-label="Edit goal"
          @click="startEdit(goal)"
        >
          ✎
        </button>
        <button
          type="button"
          class="icon-btn delete-btn"
          title="Delete Goal"
          aria-label="Delete Goal"
          @click="deleteGoal(goal.id)"
        >
          x
        </button>
        <span class="badge">{{ goal.category }}</span>
        <h3>{{ goal.title }}</h3>
        <p><strong>Daily:</strong> {{ goal.dailyAction }}</p>
      </li>
    </ul>
  </section>
</template>

<style scoped>
.card-actions {
  position: absolute;
  top: 0.65rem;
  right: 0.65rem;
  display: flex;
  gap: 0.25rem;
}

.icon-btn {
  background: transparent;
  color: #555;
  padding: 0.25rem 0.45rem;
  font-size: 1.1rem;
  line-height: 1;
  border-radius: 4px;
}

.icon-btn:hover {
  background: #f0f0f0;
  color: #222;
}

.delete-btn:hover {
  background: #fee2e2;
  color: #b91c1c;
}

.goal-form {
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
  margin-bottom: 1.5rem;
}

.form-actions {
  display: flex;
  gap: 0.5rem;
}

.form-actions button {
  flex: 1;
}

input, select, button {
  padding: 0.65rem;
  font-size: 1rem;
  border-radius: 6px;
  border: 1px solid #ccc;
}

button {
  background: #42b883;
  color: white;
  border: none;
  cursor: pointer;
}

.cancel-btn {
  background: #777;
}

.goal-list {
  list-style: none;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.goal-card {
  position: relative;
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  padding: 4.5rem;
  padding-right: 2.75rem;
}

.goal-card.editing {
  border-color: #42b883;
}

.edit-btn {
  position: absolute;
  top: 0.65rem;
  right: 0.65rem;
  background: transparent;
  color: #555;
  padding: 0.25rem 0.45rem;
  font-size: 1.1rem;
  line-height: 1;
  border-radius: 4px;
}

.edit-btn:hover {
  background: #f0f0f0;
  color: #222;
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
