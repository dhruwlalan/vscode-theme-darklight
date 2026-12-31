<template>
  <section class="card" :data-active="isActive">
    <CustomHeader :title="heading" @refresh="reload" />
    <p v-if="items.length > 0">{{ summary }}</p>
  </section>
</template>

<script setup lang="ts">
import { computed, ref } from "vue";
import CustomHeader from "./CustomHeader.vue";

const heading = ref("DarkLight");
const isActive = ref(true);
const items = ref<string[]>(["ui", "syntax"]);
const summary = computed(() => `${heading.value}: ${items.value.length}`);

function reload(): void {
  items.value = [...items.value];
}
</script>

<style scoped lang="scss">
$accent: #00ffff;

.card {
  border: 1px solid $accent;
  padding: 1rem;
}
</style>
