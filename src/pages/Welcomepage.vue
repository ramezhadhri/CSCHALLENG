<template>
  <WelcomeNav />

  <div class="relative bg-gradient-to-br from-gray-50 via-blue-50 to-white overflow-hidden">
    <div class="flex items-center justify-center min-h-[calc(100vh-4rem)] sm:min-h-[calc(100vh-5rem)] py-20 px-4 sm:px-6 lg:px-8">

      <div class="max-w-3xl w-full text-center">

        <h1
          class="text-4xl font-extrabold tracking-tight text-gray-900 sm:text-5xl md:text-6xl lg:text-7xl animate-fade-in-up opacity-0"
          style="animation-delay: 0.2s;"
        >
          <span class="block">Signez vos Documents</span>
          <span class="block text-[#3498DB] mt-1 sm:mt-2">en un clic</span>
        </h1>

        <p
          class="mt-6 max-w-xl mx-auto text-base text-gray-600 sm:text-lg md:text-xl animate-fade-in-up opacity-0"
          style="animation-delay: 0.5s;"
        >
         Profitez d'une solution simple, rapide et ultra-sécurisée pour toutes vos signatures électroniques.
        </p>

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

      </div>

    </div>

  </div>

</template>

<script>
import WelcomeNav from '../components/welcomeNav.vue';

export default {
    name: "Welcomepage",
    components: { WelcomeNav }
}
</script>

<style scoped>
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

.animate-fade-in-up {
  animation-name: fadeInUp;
  animation-duration: 0.8s;
  animation-timing-function: ease-out;
  animation-fill-mode: forwards;
}

.opacity-0 {
  opacity: 0;
}
</style>