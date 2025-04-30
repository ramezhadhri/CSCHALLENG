<template>
  <!-- Full screen container with a subtle background, centering the card -->
  <div class="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">

    <!-- Login Card -->
    <div class="max-w-md w-full bg-white p-8 sm:p-10 lg:p-12 rounded-xl shadow-lg space-y-8 border border-gray-200">

      <!-- Logo -->
      <div>
         <router-link to="/" class="flex justify-center">
            <span class="text-4xl sm:text-5xl font-bold text-[#3498DB]">
                Neo<span class="text-[#2ECC71]">Sign</span>
            </span>
         </router-link>
      </div>

      <!-- Title -->
      <div class="text-center">
        <h2 class="mt-6 text-2xl sm:text-3xl font-extrabold text-gray-900">
          Connectez-vous à votre compte
        </h2>
        <!-- Optional subtitle if needed -->
        <!-- <p class="mt-2 text-sm text-gray-600">
          Accédez à votre tableau de bord NeoSign.
        </p> -->
      </div>

       <!-- Display Login Error Messages -->
       <div v-if="error" class="bg-red-50 border border-red-200 text-red-800 p-3 rounded-md text-center text-sm font-medium shadow-sm">
         {{ error }}
       </div>

      <!-- Login Form -->
      <form class="mt-8 space-y-6" @submit.prevent="login" novalidate>
         <!-- Inputs Grouped -->
        <div class="rounded-md shadow-sm -space-y-px">
          <div>
            <label for="email-address" class="sr-only">Adresse e-mail</label>
            <input
              id="email-address"
              name="email"
              type="email"
              autocomplete="email"
              required
              v-model="form.email"
              class="appearance-none relative block w-full px-4 py-3 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-t-md focus:outline-none focus:ring-2 focus:ring-offset-1 focus:ring-[#3498DB] focus:border-[#3498DB] focus:z-10 sm:text-sm"
              placeholder="Adresse e-mail"
              aria-label="Adresse e-mail"
            />
          </div>
          <div>
            <label for="password" class="sr-only">Mot de passe</label>
            <input
              id="password"
              name="password"
              type="password"
              autocomplete="current-password"
              required
              v-model="form.password"
              class="appearance-none relative block w-full px-4 py-3 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-b-md focus:outline-none focus:ring-2 focus:ring-offset-1 focus:ring-[#3498DB] focus:border-[#3498DB] focus:z-10 sm:text-sm"
              placeholder="Mot de passe"
              aria-label="Mot de passe"
            />
          </div>
        </div>

        <!-- Forgot Password Link -->
        <div class="flex items-center justify-end">
          <div class="text-sm">
            <router-link to="/forgot-password" class="font-medium text-[#3498DB] hover:text-[#2980B9] hover:underline">
              Mot de passe oublié ?
            </router-link>
          </div>
        </div>

        <!-- Submit Button -->
        <div>
          <button type="submit" class="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-[#3498DB] hover:bg-[#2980B9] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#3498DB] transition duration-150 ease-in-out disabled:opacity-60" :disabled="isLoading || !form.email || !form.password">
            <span class="absolute left-0 inset-y-0 flex items-center pl-3" v-if="isLoading">
              <!-- Loading Spinner -->
              <svg class="h-5 w-5 text-blue-200 animate-spin" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
            </span>
            <span v-if="isLoading">Connexion en cours...</span>
            <span v-else>Se connecter</span>
          </button>
        </div>
      </form>

      <!-- Link to Signup -->
      <div class="text-sm text-center pt-4 border-t border-gray-200">
         <p class="text-gray-600">
            Pas encore de compte ?
            <router-link to="/signup" class="font-medium text-[#3498DB] hover:text-[#2980B9] hover:underline">
               Inscrivez-vous
            </router-link>
         </p>
      </div>

    </div> <!-- End Login Card -->
  </div> <!-- End Full screen container -->
</template>

<script>
import axios from "../util/axios.js"; // Ensure path is correct

export default {
  name: "Login",
  data() {
    return {
      form: {
        email: "",
        password: "",
      },
      isLoading: false, // State to track loading status
      error: null,      // State to store error messages
    };
  },
  methods: {
    async login() { // No event needed if using @submit.prevent
      this.isLoading = true; // Start loading
      this.error = null;     // Clear previous errors

      // Basic client-side check (optional, server validates anyway)
      if (!this.form.email || !this.form.password) {
        this.error = "Veuillez remplir l'e-mail et le mot de passe.";
        this.isLoading = false;
        return;
      }

      try {
        const response = await axios.post("/api/Authen/login", {
          email: this.form.email,
          password: this.form.password,
        });

        console.log("Login Response Status:", response.status);
        console.log("Login Response Data:", response.data);

        // Check for success status AND token presence
        if (response.status === 200 && response.data && response.data.token) {
          const token = response.data.token;
          localStorage.setItem("authToken", token); // Store the token
          axios.defaults.headers.common['Authorization'] = `Bearer ${token}`; // Optional: Set token for subsequent requests in this session via axios default headers

          console.log("Login successful, token stored:", token);

          // Redirect to the intended page (e.g., dashboard or home)
           this.$router.push("/home"); // Adjust "/home" to your target route
          // Or use replace to prevent going back to login with back button:
          // this.$router.replace("/home");

        } else {
           // Handle cases where API returns 200 but no token (shouldn't happen ideally)
           console.error("Login failed: No token received despite 200 status.", response.data);
           this.error = "Échec de la connexion. Réponse invalide du serveur.";
        }
      } catch (err) {
        console.error("Error during login:", err);
         this.error = "Une erreur s'est produite."; // Default error

         if (err.response) {
             // The request was made and the server responded with a status code
             // that falls out of the range of 2xx
             console.error("Login Error Status:", err.response.status);
             console.error("Login Error Data:", err.response.data);

             if (err.response.status === 401 || err.response.status === 400 ) { // 401 Unauthorized or 400 Bad Request (often used for bad credentials)
                  this.error = "Adresse e-mail ou mot de passe incorrect.";
             } else {
                // Handle other server errors (500 Internal Server Error, etc.)
                 this.error = `Erreur serveur (${err.response.status}). Veuillez réessayer plus tard.`;
                 // Optionally log more details from err.response.data if available
                 if (err.response.data && err.response.data.message) {
                     this.error += ` Détail: ${err.response.data.message}`;
                 }
             }
         } else if (err.request) {
             // The request was made but no response was received
             console.error("Login No Response:", err.request);
             this.error = "Impossible de contacter le serveur. Vérifiez votre connexion réseau.";
         } else {
             // Something happened in setting up the request that triggered an Error
             console.error("Login Request Setup Error:", err.message);
              this.error = "Erreur lors de la préparation de la requête.";
         }
      } finally {
        this.isLoading = false; // Stop loading regardless of outcome
      }
    },
  },
};
</script>

<style scoped>
/* Scoped styles if needed */
</style>