<template>
  <div class="flex h-screen flex-col"> 

    <!-- Navbar (Always on top) -->
    <div class="fixed top-0 left-0 right-0 z-30 h-16"> 
      <Navigation @toggle-sidebar="toggleMobileSidebar" />
    </div>

    <!-- Main Area (Below Navbar) -->
    <div class="mt-16 flex flex-1 overflow-hidden"> 

      <!-- Sidebar Container (Handles Desktop Fixed & Mobile Sliding BELOW navbar) -->
       <div
           :class="[
              'fixed inset-y-0 left-0 z-40 flex w-64 flex-col border-r border-gray-200 bg-white transition-transform duration-300 ease-in-out',
              'top-16 bottom-0', // Position BELOW navbar and to bottom
              'lg:translate-x-0 lg:pt-0', // Desktop state: visible, no top padding needed if content starts below
              isMobileSidebarOpen ? 'translate-x-0' : '-translate-x-full', // Mobile slide
           ]"
           style="height: calc(100vh - 4rem);" 
       >
            
           <Sidebar :is-mobile-open="isMobileSidebarOpen" @close-sidebar="closeMobileSidebar" class="flex-1 overflow-y-auto" />
           
      </div>

       <!-- Mobile Overlay -->
       <transition name="fade">
          <div
             v-if="isMobileSidebarOpen"
              @click="closeMobileSidebar"
              class="fixed inset-0 z-30 bg-gray-900/50 lg:hidden"
              aria-hidden="true"
          ></div>
      </transition>

      <!-- Main Content Area -->
    
       <main class="flex-1 overflow-y-auto bg-gray-50 lg:ml-64">
          
          <div class="p-4 sm:p-6 lg:p-8">
              <router-view />
          </div>
       </main>

    </div>
  </div>
</template>

<script>
// Script section remains the same as the previous AppLayout
import { ref, provide } from 'vue';
import Navigation from "./Navigation.vue";
import Sidebar from "./Sidebar.vue";

export default {
  name: "AppLayout",
  components: { Navigation, Sidebar },
  setup() {
    const isMobileSidebarOpen = ref(false);

    const toggleMobileSidebar = () => {
      isMobileSidebarOpen.value = !isMobileSidebarOpen.value;
    };

    const closeMobileSidebar = () => {
      isMobileSidebarOpen.value = false;
    };

    provide('closeMobileSidebar', closeMobileSidebar);

    return {
      isMobileSidebarOpen,
      toggleMobileSidebar,
      closeMobileSidebar,
    };
  },
};
</script>

<style scoped>
/* Overlay Fade Transition */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease-out;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
/* Sidebar Transition defined inline with classes */
</style>