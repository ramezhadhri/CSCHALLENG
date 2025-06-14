<template>
    <div class="signature-status-page flex items-center justify-center min-h-screen bg-gradient-to-br from-green-50 to-teal-50 px-4 py-12">
      <!-- Loading State -->
      <div v-if="status === 'loading'" class="bg-white p-8 md:p-10 lg:p-12 rounded-xl shadow-2xl text-center max-w-lg w-full transform transition-all">
        <div class="mb-6">
          <!-- Simple Spinner SVG -->
          <svg class="animate-spin h-16 w-16 text-blue-600 mx-auto" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
            <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
        </div>
        <h1 class="text-xl md:text-2xl font-semibold text-gray-700 mb-2">
          Traitement en cours...
        </h1>
        <p class="text-gray-600 text-lg">
          Veuillez patienter pendant que nous vérifions la signature Digigo.
        </p>
      </div>
  
      <!-- Success State -->
      <div v-else-if="status === 'success'" class="bg-white p-8 md:p-10 lg:p-12 rounded-xl shadow-2xl text-center max-w-lg w-full transform transition-all hover:scale-[1.01]">
        <div class="mb-6">
          <svg class="w-20 h-20 mx-auto text-green-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <h1 class="text-2xl md:text-3xl font-bold text-gray-800 mb-3">
          Opération Réussie !
        </h1>
        <p class="text-gray-600 mb-8 text-lg">
            La demande de signature est signée avec succès.
        </p>
        <div class="mt-8">
          <router-link
            to="/home" 
            class="inline-flex items-center justify-center px-6 py-3 text-base font-medium text-center text-white bg-blue-600 rounded-lg shadow-md hover:bg-blue-700 focus:ring-4 focus:ring-blue-300 focus:outline-none transition duration-150 ease-in-out"
          >
            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
               <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z" />
            </svg>
             Retour à l'accueil
          </router-link>
        </div>
      </div>
  
      <!-- Error State -->
      <div v-else-if="status === 'error'" class="bg-white p-8 md:p-10 lg:p-12 rounded-xl shadow-2xl text-center max-w-lg w-full transform transition-all">
        <div class="mb-6">
          <!-- Error Icon (X Circle) -->
          <svg class="w-20 h-20 mx-auto text-red-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" d="M9.75 9.75l4.5 4.5m0-4.5l-4.5 4.5M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <h1 class="text-2xl md:text-3xl font-bold text-red-700 mb-3">
          Échec de l'opération
        </h1>
        <p class="text-gray-600 mb-8 text-lg">
          {{ errorMessage || "Une erreur inattendue s'est produite lors du traitement de la signature." }}
        </p>
        <div class="mt-8">
          <router-link
            to="/home" 
            class="inline-flex items-center justify-center px-6 py-3 text-base font-medium text-center text-white bg-gray-600 rounded-lg shadow-md hover:bg-gray-700 focus:ring-4 focus:ring-gray-300 focus:outline-none transition duration-150 ease-in-out"
          >
            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
               <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z" />
            </svg>
             Retour à l'accueil
          </router-link>
        </div>
      </div>
  
    </div>
  </template>
  
  <script>
  import axios from '../util/axios'; // Assuming your axios instance is configured here
  import { jwtDecode } from "jwt-decode";
  
  export default {
    name: 'DigigoTerminate',
  
    data() {
      return {
        token: null,
        jti:null,
        status: 'loading', // 'loading', 'success', 'error'
        errorMessage: '',
      };
    },
  
    mounted() {
      this.token = this.$route.query.token;
      console.log('Token of digigo:', this.token);
      if (this.token != null) {
        this.sendToken( this.token);
      } else {
        this.status = 'error';
        this.errorMessage = "Aucun token de signature n'a été fourni. Veuillez vérifier le lien.";
        console.error('Token is missing from query parameters.');
      }
    },
  
    methods: {
      goToDashboard() { // Kept for potential future use
        this.$router.push('/home'); 
      },
      async sendToken (token){
        this.status = 'loading'; // Ensure status is loading
        try {
          const decoded = jwtDecode(token);
          this.jti = decoded.jti;
  
          if (this.jti != null) {
            console.log("JTI code  :"+this.jti);
            const res = await axios.get(`/protected-resource/Digigo/ConsommeToken/${this.jti}`);
            console.log('Response from ConsommeToken:', res.data); 
  
            const TransId = localStorage.getItem("TransId");
            const SignerId = localStorage.getItem("SignerId");
  
            if (TransId != null && SignerId != null) { // Both should exist
              console.log(`Proceeding with TransId: ${TransId}, SignerId: ${SignerId}, SignHash from ConsommeToken: ${res.data}`);
              await axios.post(`/protected-resource/Digigo/getSignHash/${res.data}/trans/${TransId}/signer/${SignerId}`);
              this.status = 'success';
              console.log('getSignHash successful, status set to success.');
            } else {
              console.error("TransId or SignerId is missing from localStorage.");
              this.status = 'error';
              this.errorMessage = "Informations de session (TransId/SignerId) manquantes. Impossible de finaliser la signature.";
            }
          } else {
            console.error("JTI is null after decoding token.");
            this.status = 'error';
            this.errorMessage = "Le token de signature est invalide ou corrompu (JTI manquant).";
          }
        } catch (error) {
          console.error('Error during sendToken process:', error);
          this.status = 'error';
          if (error.response) {
              // The request was made and the server responded with a status code
              // that falls out of the range of 2xx
              console.error("Error data:", error.response.data);
              console.error("Error status:", error.response.status);
              let serverMessage = 'Veuillez réessayer plus tard.';
              if (error.response.data && typeof error.response.data === 'string') {
                serverMessage = error.response.data;
              } else if (error.response.data && error.response.data.message) {
                serverMessage = error.response.data.message;
              }
              this.errorMessage = `Erreur du serveur (${error.response.status}): ${serverMessage}`;
          } else if (error.request) {
              // The request was made but no response was received
              this.errorMessage = "Aucune réponse du serveur. Vérifiez votre connexion internet.";
          } else if (error.name === 'InvalidTokenError') { // Specific error from jwt-decode
              this.errorMessage = "Le token de signature est invalide ou malformé.";
          }
           else {
              // Something happened in setting up the request that triggered an Error
              this.errorMessage = "Une erreur s'est produite lors de la préparation de la requête de signature.";
          }
        }
      },
    }
  };
  </script>
  
  <style scoped>
  .signature-status-page {
    /* Add any specific page styling if needed */
  }
  /* Add Tailwind utility classes directly in the template for most styling. 
     If you have very specific custom styles, you can add them here.
     e.g. 
     .custom-spinner-color {
       color: #yourCustomColor;
     }
  */
  </style>