# RUBES

A personal goal-tracking app that turns long-term yearly goals into a simple daily system. Built with Vue 3 and Vite.

## Categories

RUBES organizes goals across five core areas:
- **R**elationships
- **U**nderstanding
- **B**usywork
- **E**xercise
- **S**elf, Spirituality

## Features

- **Goals View (`GoalsView.vue`):** Create, edit, and soft-delete yearly goals, each paired with a daily action.
- **Today View (`TodayView.vue`):** Check off today's daily actions with a live progress bar.
- **Local Persistence (`useRubesStore.js`):** Automatically saves goals and daily completion logs to `localStorage` under the `rubes_data_v1` key. Soft-deleting (`deleted: true`) keeps historical logs intact.

## Project Structure

```text
src/
├── components/
│   ├── GoalCard.vue
│   ├── DailyTaskRow.vue
│   └── ConsistencyGrid.vue
├── views/
│   ├── TodayView.vue        # Default view: daily actions & progress
│   ├── GoalsView.vue        # Manage yearly goals (Add / Edit / Soft Delete)
│   └── ReviewView.vue       # Planned: weekly / monthly progress snapshot
├── composables/
│   └── useRubesStore.js     # Shared reactive state + localStorage sync
└── App.vue
