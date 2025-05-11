<template>
    <div class="signature-failure-page flex items-center justify-center min-h-screen bg-gradient-to-br from-red-50 to-orange-50 px-4 py-12">
      <div class="bg-white p-8 md:p-10 lg:p-12 rounded-xl shadow-2xl text-center max-w-lg w-full transform transition-all hover:scale-[1.01]">
  
        <!-- Icône Échec -->
        <div class="mb-6">
          <svg class="w-20 h-20 mx-auto text-red-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
          </svg>
        </div>
  
        <!-- Titre -->
        <h1 class="text-2xl md:text-3xl font-bold text-gray-800 mb-3">
          Échec de l'Opération
        </h1>
  
        <!-- Message Principal -->
        <p class="text-gray-600 mb-8 text-lg">
          Une erreur est survenue lors de l'enregistrement. Veuillez réessayer.
        </p>
  
        <!-- Boutons d'action -->
        <div class="mt-8 space-y-3 sm:space-y-0 sm:space-x-4 flex flex-col sm:flex-row justify-center">
           <button
             @click="goBack"
             class="inline-flex items-center justify-center px-6 py-3 text-base font-medium text-center text-white bg-red-600 rounded-lg shadow-md hover:bg-red-700 focus:ring-4 focus:ring-red-300 focus:outline-none transition duration-150 ease-in-out"
           >
              <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
                  <path fill-rule="evenodd" d="M7.707 3.293a1 1 0 010 1.414L5.414 7H11a7 7 0 017 7v2a1 1 0 11-2 0v-2a5 5 0 00-5-5H5.414l2.293 2.293a1 1 0 11-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clip-rule="evenodd" />
              </svg>
             Réessayer (Retour)
           </button>
           <router-link
              to="/home" 
              class="inline-flex items-center justify-center px-5 py-2.5 text-base font-medium text-center text-gray-700 bg-white rounded-lg border border-gray-300 hover:bg-gray-100 focus:ring-4 focus:ring-gray-100 transition"
            >
              Accueil
            </router-link>
          </div>
  
      </div>
    </div>
  </template>
  
  <script>
  import { defineComponent } from 'vue';
  
  export default defineComponent({
    name: 'SignatureFailure',
    // Aucune props n'est déclarée ou attendue ici
    data() {
      return {
        // Aucune donnée spécifique n'est nécessaire
      };
    },
    created() {
      console.log('[FailurePage OptionsAPI] Page Echec Créée.');
    },
    mounted() {
      console.log('[FailurePage OptionsAPI] Page Echec Montée.');
    },
    methods: {
      // Retourne à la page précédente
      goBack() {
        this.$router.go(-1); // Utilise l'historique du navigateur
      },
      // Navigation explicite (optionnel)
      goToHome() {
        this.$router.push('/home'); // Assurez-vous que '/home' existe dans vos routes
      }
    }
  });
  </script>
  
  <style scoped>
  .signature-failure-page {
    /* Optionnel */
  }
  </style>