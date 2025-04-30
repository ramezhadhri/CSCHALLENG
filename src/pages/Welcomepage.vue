<template>
    <!-- Include the navigation bar -->
    <WelcomeNav />
  
    <!-- Hero Section Container -->
    <!-- Added overflow-hidden to contain potential animation bounds -->
    <div class="relative bg-gradient-to-br from-gray-50 via-blue-50 to-white overflow-hidden">
      <div class="flex items-center justify-center min-h-[calc(100vh-4rem)] sm:min-h-[calc(100vh-5rem)] py-20 px-4 sm:px-6 lg:px-8">
        <!-- We subtract approx navbar height to better center vertically -->
  
        <!-- Content Wrapper -->
        <div class="max-w-3xl w-full text-center">
  
          <!-- Animated Main Headline -->
          <h1
            class="text-4xl font-extrabold tracking-tight text-gray-900 sm:text-5xl md:text-6xl lg:text-7xl animate-fade-in-up opacity-0"
            style="animation-delay: 0.2s;"
          >
            <span class="block">Signez vos Documents</span>
            <span class="block text-[#3498DB] mt-1 sm:mt-2">en un clic</span>
          </h1>
  
          <!-- Animated Description/Subheadline -->
          <p
            class="mt-6 max-w-xl mx-auto text-base text-gray-600 sm:text-lg md:text-xl animate-fade-in-up opacity-0"
            style="animation-delay: 0.5s;"
          >
            NeoSign transforme la manière dont vous gérez vos documents. Profitez d'une solution simple, rapide et ultra-sécurisée pour toutes vos signatures électroniques.
          </p>
  
          <!-- Animated Call to Action Button -->
          <div
            class="mt-10 md:mt-12 animate-fade-in-up opacity-0"
            style="animation-delay: 0.8s;"
          >
            <router-link
              to="/signup"
              class="inline-flex items-center justify-center px-10 py-4 border border-transparent text-lg font-semibold rounded-lg text-white bg-[#3498DB] hover:bg-[#2980B9] transition duration-200 ease-in-out shadow-lg hover:shadow-xl transform hover:-translate-y-1 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#3498DB]"
            >
              Commencer Gratuitement
            </router-link>
          </div>
  
        </div> <!-- End Content Wrapper -->
  
      </div>
  
       <!-- Optional: Subtle background shapes or elements (Example) -->
      <!-- <div class="absolute bottom-0 left-1/4 w-48 h-48 bg-blue-100 rounded-full opacity-30 blur-3xl -translate-x-1/2 animate-pulse-slow"></div> -->
      <!-- <div class="absolute top-1/4 right-0 w-64 h-64 bg-green-100 rounded-full opacity-20 blur-3xl translate-x-1/2 animate-pulse-slow-delay"></div> -->
  
  
    </div>
  
    <!-- Optional: Add more sections below -->
  
  </template>
  
  <script>
  // Ensure the path to your WelcomeNav component is correct
  import WelcomeNav from '../components/welcomeNav.vue';
  
  export default {
      name: "Welcomepage",
      components: { WelcomeNav }
  }
  </script>
  
  <style scoped>
  /* Define Animation Keyframes */
  @keyframes fadeInUp {
    from {
      opacity: 0;
      transform: translate3d(0, 30px, 0);
    }
    to {
      opacity: 1;
      transform: translate3d(0, 0, 0);
    }
  }
  
  /* Define Animation Classes */
  .animate-fade-in-up {
    animation-name: fadeInUp;
    animation-duration: 0.8s; /* Adjust duration as needed */
    animation-timing-function: ease-out;
    /* Keep the element visible after animation, respecting the opacity-0 initial state */
    animation-fill-mode: forwards;
  }
  
  /* Make sure elements are initially hidden if opacity-0 is used */
  .opacity-0 {
    opacity: 0;
  }
  
  /* Example pulse animations for optional background shapes */
  /*
  @keyframes pulseSlow {
    0%, 100% { opacity: 0.3; transform: scale(1) translateX(-50%); }
    50% { opacity: 0.5; transform: scale(1.05) translateX(-50%); }
  }
  @keyframes pulseSlowDelay {
     0%, 100% { opacity: 0.2; transform: scale(1) translateX(50%); }
     50% { opacity: 0.4; transform: scale(1.03) translateX(50%); }
  }
  .animate-pulse-slow {
     animation: pulseSlow 8s cubic-bezier(0.4, 0, 0.6, 1) infinite;
  }
  .animate-pulse-slow-delay {
      animation: pulseSlowDelay 10s cubic-bezier(0.4, 0, 0.6, 1) infinite;
      animation-delay: 1s;
  }
  */
  </style>