<template>
    <div class="signature-status-page flex items-center justify-center min-h-screen bg-gradient-to-br from-green-50 to-teal-50 px-4 py-12">
      <div class="bg-white p-8 md:p-10 lg:p-12 rounded-xl shadow-2xl text-center max-w-lg w-full transform transition-all hover:scale-[1.01]">
  
        <!-- Icône Succès -->
        <div class="mb-6">
          <svg class="w-20 h-20 mx-auto text-green-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
  
        <!-- Titre -->
        <h1 class="text-2xl md:text-3xl font-bold text-gray-800 mb-3">
          Opération Réussie !
        </h1>
  
        <!-- Message Principal -->
        <p class="text-gray-600 mb-8 text-lg">
            La demande de signature est signée avec succès
        </p>
  
        <!-- Bouton d'action -->
        <div class="mt-8">
          <router-link
            to="/home" 
            class="inline-flex items-center justify-center px-6 py-3 text-base font-medium text-center text-white bg-blue-600 rounded-lg shadow-md hover:bg-blue-700 focus:ring-4 focus:ring-blue-300 focus:outline-none transition duration-150 ease-in-out"
          >
            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
               <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z" />
            </svg>
             Retour
          </router-link>
        </div>
  
      </div>
    </div>
  </template>
  
  <script>
  import { defineComponent } from 'vue';
  
  export default defineComponent({
    name: 'SignatureStatus',
    // Pas besoin de props ici si on n'affiche pas l'ID
    // props: {
    //   transId: { type: String, default: null }
    // },
    data() {
      return {
        // Plus besoin de transactionId dans data
      };
    },
    created() {
      console.log('[StatusPage OptionsAPI] Page de succès créée.');
    },
    mounted() {
      console.log('[StatusPage OptionsAPI] Page de succès montée.');
    },
    methods: {
      // Garder une méthode pour le retour si jamais nécessaire
      goToDashboard() {
        this.$router.push('/home'); // Assurez-vous que la route existe
      }
    }
  });
  </script>
  
  <style scoped>
  .signature-status-page {
    /* Optionnel: Styles spécifiques */
  }
  </style>