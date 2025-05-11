<template>
  <div class="flex h-screen flex-col bg-gray-100">

    <div class="fixed top-0 left-0 right-0 z-30 h-16">
      <Navigation @toggle-sidebar="openNavModal" />
    </div>

    <div class="mt-16 flex flex-1 overflow-hidden">

       <div
           class="fixed inset-y-0 left-0 z-20 hidden w-64 flex-col border-r border-gray-200 bg-white lg:flex"
           style="height: calc(100vh - 4rem);"
           aria-hidden="true"
       >
           <Sidebar class="flex-1 overflow-y-auto" />
      </div>

       <NavModal v-if="isNavModalOpen" :is-open="isNavModalOpen" @close="closeNavModal" class="z-50"/>

       <main class="relative z-10 flex-1 overflow-y-auto bg-gray-50 lg:ml-64">
          <div class="p-4 sm:p-6 lg:p-8">
              <router-view v-slot="{ Component, route }">
                 <component :is="Component" :key="route.fullPath" />
              </router-view>
          </div>
       </main>

    </div>
  </div>
</template>

<script setup>
import { ref, watch } from 'vue';
import { useRoute } from 'vue-router';
import Navigation from "./Navigation.vue";
import Sidebar from "./Sidebar.vue";
import NavModal from "./NavModal.vue";

const isNavModalOpen = ref(false);
const route = useRoute();

const openNavModal = () => { isNavModalOpen.value = true; };
const closeNavModal = () => { isNavModalOpen.value = false; };

watch(
  () => route.path,
  (newPath, oldPath) => {
    if (newPath !== oldPath && isNavModalOpen.value) {
      closeNavModal();
    }
  }
);
</script>

<style scoped>
</style>