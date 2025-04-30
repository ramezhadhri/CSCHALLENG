<template>
  <!-- Full screen container with a subtle background, centering the card -->
  <div class="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">

    <!-- The Card: Contains all content, centered, with max-width -->
    <div class="max-w-md w-full bg-white p-8 sm:p-10 lg:p-12 rounded-xl shadow-lg space-y-8 border border-gray-200">

      <!-- Logo -->
      <div>
         <router-link to="/" class="flex justify-center">
             <!-- Adjusted logo size for card layout -->
            <span class="text-4xl sm:text-5xl font-bold text-[#3498DB]">
                Neo<span class="text-[#2ECC71]">Sign</span>
            </span>
         </router-link>
      </div>

      <!-- Title and Subtitle -->
      <div class="text-center">
        <h2 class="mt-6 text-2xl sm:text-3xl font-extrabold text-gray-900">
          Créez votre compte
        </h2>
        <p class="mt-2 text-sm text-gray-600">
          Entrez votre e-mail pour commencer. Nous vous guiderons ensuite.
        </p>
      </div>

       <!-- Display Success/Error Messages -->
       <div v-if="message" :class="['p-3 rounded-md text-center text-sm font-medium shadow-sm', messageType === 'success' ? 'bg-green-50 border border-green-200 text-green-800' : 'bg-red-50 border border-red-200 text-red-800']">
         {{ message }}
       </div>

      <!-- Email Input Form -->
      <form class="mt-8 space-y-6" @submit.prevent="createUserAccount" novalidate>
         <!-- Using hidden input for CSRF/honeypot if needed, otherwise remove -->
         <!-- <input type="hidden" name="remember" value="true"> -->
        <div class="rounded-md shadow-sm -space-y-px">
           <!-- -space-y-px makes borders overlap correctly when elements are stacked -->
          <div>
            <label for="email-address" class="sr-only">Adresse e-mail</label>
            <input
              id="email-address"
              name="email"
              type="email"
              v-model.trim="email"
              required
              class="appearance-none relative block w-full px-4 py-3 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-md focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#3498DB] focus:border-[#3498DB] sm:text-sm"
              placeholder="Adresse e-mail"
               aria-label="Adresse e-mail"
            />
          </div>
        </div>

        <!-- Submit Button -->
        <div>
          <button type="submit" class="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-[#3498DB] hover:bg-[#2980B9] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#3498DB] transition duration-150 ease-in-out disabled:opacity-60" :disabled="isSubmitting || !email">
            <span class="absolute left-0 inset-y-0 flex items-center pl-3" v-if="isSubmitting">
                <!-- Loading Spinner -->
                <svg class="h-5 w-5 text-blue-200 animate-spin" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                   <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                   <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
            </span>
             <span v-if="isSubmitting">Création en cours...</span>
             <span v-else>Continuer</span>
          </button>
        </div>
      </form>

      <!-- Link to Login -->
      <div class="text-sm text-center pt-4 border-t border-gray-200">
          <p class="text-gray-600">
            Déjà un compte ?
            <router-link to="/login" class="font-medium text-[#3498DB] hover:text-[#2980B9] hover:underline">
               Connectez-vous
            </router-link>
         </p>
      </div>

    </div> <!-- End Card -->
  </div> <!-- End Full screen container -->
</template>

<script>
import axios from "../util/axios.js"; // Make sure this path points to your configured axios instance

export default {
  name: "CreateUser",
  data() {
    return {
      email: '',
      isSubmitting: false,
      message: null,      // Feedback message (success or error)
      messageType: 'error' // 'success' or 'error' to control styling
    };
  },
  methods: {
    async createUserAccount() {
      // Simple client-side check
       if (!this.email) {
          this.message = "L'adresse e-mail est requise.";
          this.messageType = 'error';
          return;
       }
      // Add basic regex validation if needed
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(this.email)) {
          this.message = "Veuillez entrer une adresse e-mail valide.";
          this.messageType = 'error';
          return;
      }

      this.isSubmitting = true;
      this.message = null; // Clear previous messages on new submission

      try {
        const url = `/api/Authen/CreateUser`;
        const requestBody = { email: this.email };

        console.log("Sending request to:", url);
        console.log("Request body:", requestBody);

        const response = await axios.post(url, requestBody);

        console.log("API Response Status:", response.status);
        console.log("API Response Data:", response.data);

        // --- Success Handling --- (Adjust status codes based on *your* API)
        if ([200, 201, 202].includes(response.status)) {
          this.message = "Compte initialisé avec succès ! Veuillez vérifier votre boîte de réception pour finaliser votre inscription.";
          this.messageType = 'success';
          this.email = ''; // Clear input field after successful submission
        } else {
          console.warn("CreateUser returned an unexpected success status:", response.status, response.data);
          this.message = `Opération acceptée (statut ${response.status}), mais la réponse était inattendue. Veuillez vérifier votre e-mail.`;
          this.messageType = 'success';
        }

      } catch (error) {
        console.error("Error during CreateUser API call:", error);
        this.messageType = 'error'; // Set message type to error

        if (error.response) {
          console.error("Server Response Error Status:", error.response.status);
          console.error("Server Response Error Data:", error.response.data);
          let serverMessage = "Une erreur inconnue est survenue.";
           // Extract message - customize based on your API's error structure
          if (error.response.data) {
             if (typeof error.response.data === 'string') { serverMessage = error.response.data; }
             else if (error.response.data.message) { serverMessage = error.response.data.message; }
             else if (error.response.data.title) { serverMessage = error.response.data.title; }
             else if (error.response.data.errors) { serverMessage = Object.values(error.response.data.errors).flat().join(' ');}
          }
           // Specific error messages
          if (error.response.status === 409) { this.message = "Cet e-mail est déjà utilisé. Essayez de vous connecter."; }
          else if (error.response.status === 400) { this.message = `E-mail invalide ou requête incorrecte. (${serverMessage})`; }
          else { this.message = `Erreur ${error.response.status}: ${serverMessage}`; }

        } else if (error.request) {
          console.error("No response received:", error.request);
          this.message = "Erreur réseau. Impossible de contacter le serveur.";
        } else {
          console.error("Request Setup Error:", error.message);
          this.message = "Erreur lors de la préparation de la requête.";
        }
      } finally {
        this.isSubmitting = false; // Re-enable the submit button
      }
    },
  },
};
</script>

<style scoped>
/* You can add specific scoped styles here if absolutely necessary, */
/* but Tailwind should handle most of the styling. */
</style>