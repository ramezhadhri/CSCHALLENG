<template>
    <transition name="fade">
      <div v-if="show" :class="alertClasses" role="alert" tabindex="-1" aria-live="assertive">
        <div class="flex items-start">
          <div class="shrink-0">
            <span :class="iconWrapperClasses" class="inline-flex justify-center items-center size-8 rounded-full border-4">
              <svg v-if="type === 'success'" class="shrink-0 size-4" :class="iconClasses" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z"></path><path d="m9 12 2 2 4-4"></path></svg>
              <svg v-else-if="type === 'error'" class="shrink-0 size-4" :class="iconClasses" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18"></path><path d="m6 6 12 12"></path></svg>
              <svg v-else-if="type === 'warning'" class="shrink-0 size-4" :class="iconClasses" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m21.73 18-8-14a2 2 0 0 0-3.46 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><path d="M12 9v4"/><path d="M12 17h.01"/></svg>
              <svg v-else class="shrink-0 size-4" :class="iconClasses" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>
            </span>
          </div>
          <div class="ms-3 flex-1">
            <h3 v-if="title" class="text-gray-800 font-semibold dark:text-white">
              {{ title }}
            </h3>
            <p class="text-sm text-gray-700 dark:text-neutral-400">
              {{ message }}
            </p>
          </div>
          <button @click="$emit('close')" class="ml-4 shrink-0 p-1 text-gray-400 hover:text-gray-600 dark:hover:text-neutral-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-white focus:ring-blue-600 rounded-full">
             <span class="sr-only">Close</span>
             <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-5 h-5"> <path stroke-linecap="round" stroke-linejoin="round" d="M6 18 18 6M6 6l12 12" /> </svg>
          </button>
        </div>
      </div>
    </transition>
  </template>
  
  <script>
  export default {
    name: 'AlertComponent',
    props: {
      show: { type: Boolean, default: false },
      type: { type: String, default: 'info' }, // info, success, warning, error
      title: { type: String, default: '' },
      message: { type: String, required: true },
    },
    emits: ['close'],
    computed: {
      baseAlertClasses() {
        return 'rounded-lg p-4 w-full max-w-lg mx-auto my-4 shadow-md';
      },
      alertClasses() {
        let classes = [this.baseAlertClasses];
        switch (this.type) {
          case 'success':
            classes.push('bg-teal-50 border-t-2 border-teal-500 dark:bg-teal-800/30');
            break;
          case 'error':
            classes.push('bg-red-50 border-s-4 border-red-500 dark:bg-red-800/30');
            break;
          case 'warning':
            classes.push('bg-yellow-50 border-s-4 border-yellow-500 dark:bg-yellow-800/30');
            break;
          case 'info':
          default:
            classes.push('bg-blue-50 border-s-4 border-blue-500 dark:bg-blue-800/30');
            break;
        }
        return classes;
      },
      iconWrapperClasses() {
         switch (this.type) {
             case 'success': return 'border-teal-100 bg-teal-200 text-teal-800 dark:border-teal-900 dark:bg-teal-800 dark:text-teal-400';
             case 'error': return 'border-red-100 bg-red-200 text-red-800 dark:border-red-900 dark:bg-red-800 dark:text-red-400';
             case 'warning': return 'border-yellow-100 bg-yellow-200 text-yellow-800 dark:border-yellow-900 dark:bg-yellow-800 dark:text-yellow-400';
             case 'info': default: return 'border-blue-100 bg-blue-200 text-blue-800 dark:border-blue-900 dark:bg-blue-800 dark:text-blue-400';
        }
      },
       iconClasses() {
         // This is needed because text colors above apply to span, not svg directly sometimes
         switch (this.type) {
             case 'success': return 'text-teal-800 dark:text-teal-400';
             case 'error': return 'text-red-800 dark:text-red-400';
             case 'warning': return 'text-yellow-800 dark:text-yellow-400';
             case 'info': default: return 'text-blue-800 dark:text-blue-400';
        }
      },
    },
  };
  </script>
  
  <style scoped>
  .fade-enter-active,
  .fade-leave-active {
    transition: opacity 0.3s ease;
  }
  .fade-enter-from,
  .fade-leave-to {
    opacity: 0;
  }
  </style>