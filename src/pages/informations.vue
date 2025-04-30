<template>
  <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
    <h1 class="text-center text-3xl font-bold text-gray-800 mb-10">
      Mes informations personnelles
    </h1>

    <!-- Form Container Card -->
    <div class="bg-white p-6 sm:p-8 rounded-xl shadow-md border border-gray-200">
      <form @submit.prevent="saveChanges">

        <!-- Responsive Grid for Form Fields -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-6 mb-8">

          <!-- Prénom Field -->
          <div>
            <label for="prenom" class="block text-sm font-medium text-gray-700 mb-1">Prénom</label>
            <input
              type="text"
              id="prenom"
              class="form-input"
              placeholder="Votre prénom"
              :disabled="!isEditing"
              :class="{ 'form-input-disabled': !isEditing }"
              v-model.trim="formData.prenom"
            />
          </div>

          <!-- Nom Field -->
          <div>
            <label for="nom" class="block text-sm font-medium text-gray-700 mb-1">Nom</label>
            <input
              type="text"
              id="nom"
              class="form-input"
              placeholder="Votre nom"
              :disabled="!isEditing"
              :class="{ 'form-input-disabled': !isEditing }"
              v-model.trim="formData.nom"
            />
          </div>

          <!-- Email Field -->
          <div class="md:col-span-2"> 
            <label for="email" class="block text-sm font-medium text-gray-700 mb-1">Email</label>
            <input
              type="email"
              id="email"
              class="form-input w-full"
              placeholder="Votre adresse e-mail "
               :disabled="!isEditing"
              :class="{ 'form-input-disabled': !isEditing } " 
              v-model.trim="formData.email"
              aria-describedby="email-hint"
            />
             <!-- <p v-if="!isEditing" class="mt-1 text-xs text-gray-500" id="email-hint">L'adresse e-mail n'est généralement pas modifiable.</p> -->
          </div>

          <!-- Téléphone Field -->
          <div>
            <label for="telephone" class="block text-sm font-medium text-gray-700 mb-1">Téléphone</label>
            <div class="flex rounded-lg shadow-sm border border-gray-300 focus-within:border-blue-500 focus-within:ring-1 focus-within:ring-blue-500"
                 :class="{'bg-gray-100 border-gray-200' : !isEditing}" >
              <span class="inline-flex items-center px-3 border-r border-gray-300 bg-gray-50 text-gray-500 sm:text-sm rounded-l-md">
                <img width="24" height="24" src="https://img.icons8.com/color/48/tunisia.png" alt="TN" />
                <span class="ml-1.5 font-medium">+216</span>
              </span>
              <input
                type="tel"
                id="telephone"
                name="telephone"
                class="flex-1 block w-full rounded-none rounded-r-lg sm:text-sm py-3 px-4 border-0 focus:ring-0 disabled:bg-gray-100 disabled:cursor-not-allowed"
                 placeholder="XX XXX XXX"
                :disabled="!isEditing"
                pattern="[0-9\s]{8,10}" 
                v-model.trim="formData.telephone"
              />
            </div>
          </div>

        </div> 

        <!-- Action Buttons -->
        <div class="flex justify-end space-x-3 border-t border-gray-200 pt-6 mt-6">
          <button
             v-if="isEditing"
             type="button"
             @click="cancelEdit"
             class="inline-flex justify-center py-2 px-6 border border-gray-300 rounded-lg shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-400 transition duration-150"
          >
            Annuler
          </button>
          <button
            type="button"
            @click="toggleEditOrSave"
            class="inline-flex justify-center items-center py-2 px-8 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white focus:outline-none focus:ring-2 focus:ring-offset-2 transition duration-150"
             :class="[ isEditing ? 'bg-green-600 hover:bg-green-700 focus:ring-green-500' : 'bg-[#3498DB] hover:bg-[#2980B9] focus:ring-[#3498DB]' ]"
             :disabled="isLoading"
          >
             <!-- Loading Spinner -->
              <svg v-if="isLoading && isEditing" class="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
             {{ buttonText }}
          </button>
        </div>

         <!-- Status Message -->
          <div v-if="statusMessage" :class="['mt-4 text-sm text-center p-2 rounded-md', statusType === 'success' ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700']">
             {{ statusMessage }}
          </div>

      </form>
    </div>
  </div>
</template>

<script>
import { jwtDecode } from 'jwt-decode'; // Keep if needed
// import axios from "../util/axios"; // Uncomment when API is ready

export default {
  name: "Information",
  data() {
    return {
      isEditing: false,
      isLoading: false, // For save operation feedback
      statusMessage: '',
      statusType: 'error', // 'success' or 'error'
      originalData: {}, // Store original data for cancellation
      formData: {        // Use a form data object
        prenom: "",
        nom: "",
        email: "",
        telephone: "",
      },
      userInfoFromToken: null, // Store decoded token info
    };
  },
  computed: {
    buttonText() {
      if (this.isEditing) {
        return this.isLoading ? 'Enregistrement...' : 'Enregistrer';
      }
      return 'Modifier';
    }
  },
   mounted() {
      this.fetchUserInfo(); // Fetch user info when component mounts
   },
  methods: {
     fetchUserInfo() {
       // --- METHOD 1: Using hardcoded data (as fallback or if no API) ---
       const hardcodedData = {
           prenom: "Ramez",
           nom: "hadhri",
           email: "hadhriramez0@gmail.com",
           telephone: "52244300"
        };
       this.formData = { ...hardcodedData };
       this.originalData = { ...hardcodedData }; // Store for cancellation

        // --- METHOD 2: Using JWT (Keep logic, but handle potential missing fields) ---
        // const token = localStorage.getItem("authToken");
        // if (token) {
        //    try {
        //       this.userInfoFromToken = jwtDecode(token);
        //       console.log("Decoded Token Info:", this.userInfoFromToken);

        //       // Populate form, providing fallbacks for missing token claims
        //       this.formData.email = this.userInfoFromToken?.email ?? 'email.non.defini@example.com'; // Provide fallback
        //       this.formData.prenom = this.userInfoFromToken?.prenom ?? ''; // Use token name structure if exists or specific claims
        //       this.formData.nom = this.userInfoFromToken?.nom ?? ''; // e.g., 'http://schemas.xmlsoap.org/ws/2005/05/identity/claims/surname'
        //       this.formData.telephone = this.userInfoFromToken?.phone_number ?? ''; // Standard OIDC claim, adjust if different

        //       // Store original data for potential cancellation
        //       this.originalData = { ...this.formData };

        //    } catch (error) {
        //       console.error("Invalid token:", error);
        //       this.statusMessage = "Votre session est invalide ou a expiré. Veuillez vous reconnecter.";
        //       this.statusType = 'error';
        //       localStorage.removeItem("authToken");
        //       // Optionally redirect to login after a delay
        //       // setTimeout(() => this.$router.push("/login"), 3000);
        //    }
        // } else {
        //    console.log("No token found, using placeholder data or redirecting.");
        //    this.statusMessage = "Veuillez vous connecter pour voir vos informations.";
        //    this.statusType = 'error';
        //    // Fallback to hardcoded or redirect
        //    this.formData = { ...hardcodedData }; // Or this.$router.push('/login');
        //    this.originalData = { ...hardcodedData };
        // }

       // --- METHOD 3: Fetching from API (Example Structure) ---
        /*
        async fetchFromApi() {
            this.isLoading = true; // Indicate loading
            try {
                // Assuming your axios instance includes the auth token automatically
                const response = await axios.get('/api/user/profile'); // Adjust endpoint
                if (response.data) {
                    this.formData.prenom = response.data.firstName || '';
                    this.formData.nom = response.data.lastName || '';
                    this.formData.email = response.data.email || '';
                    this.formData.telephone = response.data.phoneNumber || '';
                    this.originalData = { ...this.formData }; // Store original data
                } else {
                     throw new Error("No data received from profile API");
                }
            } catch (error) {
                console.error("Error fetching user info from API:", error);
                this.statusMessage = "Impossible de charger vos informations. Veuillez réessayer.";
                this.statusType = 'error';
                // Optionally fallback to JWT or hardcoded data
            } finally {
                this.isLoading = false;
            }
        }
        // Call this method in mounted() instead:
        // this.fetchFromApi();
        */
    },

    toggleEditOrSave() {
      this.statusMessage = ''; // Clear previous messages
      if (this.isEditing) {
        // Currently in edit mode, so trigger Save action
        this.saveChanges();
      } else {
        // Currently in view mode, so enable editing
        this.isEditing = true;
         // Optionally focus the first editable field
         this.$nextTick(() => {
            const firstInput = this.$el.querySelector('input:not([disabled]):not([readonly])');
            firstInput?.focus();
         });
      }
    },

    async saveChanges() {
      this.isLoading = true;
      this.statusMessage = '';
      console.log("Saving data:", this.formData);

       // ** Replace with actual API Call **
      try {
           // Simulate API delay
           await new Promise(resolve => setTimeout(resolve, 1500));

           // Example API call structure (uncomment and adapt when ready)
          // const response = await axios.put('/api/user/profile', { // Adjust endpoint and method (PUT or PATCH)
          //    firstName: this.formData.prenom,
          //    lastName: this.formData.nom,
          //    phoneNumber: this.formData.telephone
          //    // Usually email isn't updated here, but include if your API allows
          //    // email: this.formData.email
          // });

           // Assuming API call was successful (response.status === 200 or similar)
           // console.log("API Save Response:", response.data);

            this.isEditing = false; // Exit edit mode
            this.originalData = { ...this.formData }; // Update original data to the newly saved data
            this.statusMessage = 'Informations mises à jour avec succès !';
            this.statusType = 'success';

       } catch (error) {
          console.error("Error saving changes:", error);
          this.statusMessage = "Échec de la mise à jour. Veuillez réessayer.";
           // Add more specific error handling based on API response if available
           // if (error.response && error.response.data && error.response.data.message) {
           //    this.statusMessage += ` Erreur: ${error.response.data.message}`;
           // }
          this.statusType = 'error';
          // Do not exit edit mode on failure, allow user to retry
       } finally {
           this.isLoading = false;
       }
    },

    cancelEdit() {
       this.isEditing = false;
       this.formData = { ...this.originalData }; // Restore original data
       this.statusMessage = ''; // Clear any messages
    }
  },
};
</script>

<style scoped>
/* Base input styles */
.form-input {
  @apply block w-full py-3 px-4 border border-gray-300 rounded-lg text-sm sm:text-base shadow-sm placeholder-gray-400;
  @apply focus:outline-none focus:ring-2 focus:ring-offset-1 focus:ring-blue-500 focus:border-blue-500;
  @apply transition duration-150 ease-in-out;
}

/* Styles for disabled/readonly state */
.form-input-disabled {
  @apply bg-gray-100 border-gray-200 text-gray-600 cursor-not-allowed;
}

/* Minor adjustment for tel input focus inside group */
input[type="tel"]:focus {
    outline: none;
    box-shadow: none;
    border: none; /* Border is handled by parent */
}
</style>