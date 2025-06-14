<template>
  <div
    class="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8"
  >
    <div
      class="max-w-lg w-full bg-white p-6 sm:p-8 lg:p-10 rounded-xl shadow-lg space-y-8 border border-gray-200"
    >
      <div class="text-center">
        <h2 class="text-2xl sm:text-3xl font-bold text-gray-800">
          Lier votre compte DigiGo
        </h2>
      </div>

      <div class="flex flex-col items-center text-center space-y-4">
        <img :src="DigigoLOGO" alt="Logo DiGIGO" class="w-36 h-auto" />
        <p class="text-sm text-gray-600 max-w-md" v-if="!isLinked || initialCheckLoading">
          Pour utiliser certaines fonctionnalités avancées de signature,
          veuillez lier votre compte NeoSign en entrant l'adresse e-mail
          associée à votre identité numérique DigiGo.
        </p>
      </div>

      <!-- Status Message Display -->
      <div
        v-if="statusMessage && !initialCheckLoading"
        :class="[
          'p-3 rounded-md text-center text-sm font-medium shadow-sm',
          statusType === 'success'
            ? 'bg-green-50 border border-green-200 text-green-800'
            : statusType === 'error'
            ? 'bg-red-50 border border-red-200 text-red-800'
            : 'bg-blue-50 border border-blue-200 text-blue-800',
        ]"
      >
        {{ statusMessage }}
      </div>

      <!-- Initial Loading State -->
       <div v-if="initialCheckLoading" class="text-center py-4">
        <svg
          class="h-8 w-8 text-[#3498DB] animate-spin mx-auto"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
        >
          <circle
            class="opacity-25"
            cx="12"
            cy="12"
            r="10"
            stroke="currentColor"
            stroke-width="4"
          ></circle>
          <path
            class="opacity-75"
            fill="currentColor"
            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
          ></path>
        </svg>
        <p class="mt-2 text-sm text-gray-600">Vérification du statut DigiGo...</p>
      </div>

      <!-- Display When Account IS Linked -->
      <div v-if="isLinked && !initialCheckLoading" class="space-y-6 text-center border-t border-gray-200 pt-6">
        <p class="text-base text-gray-700">
          Votre compte NeoSign est actuellement lié à l'identité numérique DigiGo :
        </p>
        <p class="text-xl font-semibold text-green-700 bg-green-50 p-3 rounded-md border border-green-200">
          {{ linkedDigigoEmail }}
        </p>
        <button
          @click="confirmUnlink"
          :disabled="isUnlinking"
          class="group relative w-full sm:w-auto mx-auto flex justify-center items-center py-3 px-6 border border-transparent text-sm font-medium rounded-md text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 transition duration-150 ease-in-out disabled:opacity-60 disabled:cursor-not-allowed"
        >
          <svg
            v-if="!isUnlinking"
            xmlns="http://www.w3.org/2000/svg"
            class="h-5 w-5 mr-2 group-hover:text-red-100"
            viewBox="0 0 20 20"
            fill="currentColor"
          >
            <path
              fill-rule="evenodd"
              d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z"
              clip-rule="evenodd"
            />
          </svg>
          <svg v-if="isUnlinking" class="animate-spin h-5 w-5 mr-3 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
            <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
          <span v-if="isUnlinking">Déconnexion en cours...</span>
          <span v-else>Délier le compte</span>
        </button>
      </div>

      <!-- Form to Link Account (shown if not linked and not initial checking) -->
      <form v-if="!isLinked && !initialCheckLoading" @submit.prevent="linkDigigoAccount" class="space-y-6">
        <div>
          <label
            for="digigo-email"
            class="block text-sm font-medium text-gray-700 mb-1"
            >E-mail du compte DigiGo à lier</label
          >
          <input
            id="digigo-email"
            name="digigoEmail"
            type="email"
            required
            v-model.trim="digigoEmail"
            class="form-input w-full"
            placeholder="exemple@digigo.tn"
            :disabled="isLoading"
          />
        </div>

        <div>
          <button
            type="submit"
            class="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-medium rounded-md text-white focus:outline-none focus:ring-2 focus:ring-offset-2 transition duration-150 ease-in-out disabled:opacity-60"
            :class="'bg-[#3498DB] hover:bg-[#2980B9] focus:ring-[#3498DB]'"
            :disabled="isLoading || !digigoEmail"
          >
            <span
              class="absolute left-0 inset-y-0 flex items-center pl-3"
              v-if="isLoading"
            >
              <svg
                class="h-5 w-5 text-blue-100 animate-spin"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
              >
                <circle
                  class="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  stroke-width="4"
                ></circle>
                <path
                  class="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                ></path>
              </svg>
            </span>
            <span v-if="isLoading">Liaison en cours...</span>
            <span v-else>Confirmer et Lier</span>
          </button>
        </div>
      </form>
    </div>
  </div>
</template>

<script>
import DigigoLOGO from "../assets/digigilogo.png"; // Ensure this path is correct
import instance from "../util/axios"; // Ensure this path is correct
import { jwtDecode } from 'jwt-decode'; // Standard import for jwt-decode

const API_BASE_URL = "protected-resource/Digigo";
export default {
  name: "CertifDigigo",
  data() {
    return {
      DigigoLOGO,
      digigoEmail: "", // User input for linking
      linkedDigigoEmail: "", // Email confirmed as linked by the backend
      isLoading: false, // For the linking process (POST request)
      isUnlinking: false, // For the unlinking process (DELETE request)
      initialCheckLoading: true, // For the initial check on mount (GET request)
      statusMessage: "",
      statusType: "error", // 'success', 'error', or 'info'
      isLinked: false,
      userId: null, // To store the user ID from the token
    };
  },
  async mounted() {
    // _isUserAuthenticated will be called by checkDigigoLinkStatus,
    // which will attempt to set this.userId
    await this.checkDigigoLinkStatus();
  },
  methods: {
    _isUserAuthenticated() {
      const token = localStorage.getItem("authToken");
      if (!token) {
        this.statusMessage = "Session utilisateur non trouvée. Veuillez vous reconnecter.";
        this.statusType = "error";
        this.initialCheckLoading = false;
        this.isLoading = false;
        this.isUnlinking = false;
        this.userId = null;
        return false;
      }
      try {
        const decoded = jwtDecode(token);
        // Extract userId using the claim provided
        this.userId = decoded["http://schemas.xmlsoap.org/ws/2005/05/identity/claims/nameidentifier"];
        
        if (!this.userId) {
          console.error("User ID not found in token claim 'http://schemas.xmlsoap.org/ws/2005/05/identity/claims/nameidentifier'. Decoded token:", decoded);
          this.statusMessage = "Impossible d'identifier l'utilisateur à partir du token. Veuillez vous reconnecter.";
          this.statusType = "error";
          this.initialCheckLoading = false;
          this.isLoading = false;
          this.isUnlinking = false;
          return false;
        }
        return true;
      } catch (error) {
        console.error("Error decoding token:", error);
        this.statusMessage = "Session invalide ou corrompue. Veuillez vous reconnecter.";
        this.statusType = "error";
        this.initialCheckLoading = false;
        this.isLoading = false;
        this.isUnlinking = false;
        this.userId = null;
        return false;
      }
    },

    async checkDigigoLinkStatus() {
      this.initialCheckLoading = true;
      this.statusMessage = "";
      this.statusType = "";

      if (!this._isUserAuthenticated()) {
          // _isUserAuthenticated already set flags and message
          return;
      }
      
      // Defensive check, though _isUserAuthenticated should ensure this.userId is set if it returns true
      if (!this.userId) {
        this.statusMessage = "ID utilisateur non disponible après vérification d'authentification. Impossible de vérifier le statut DigiGo.";
        this.statusType = "error";
        this.initialCheckLoading = false;
        return;
      }

      try {
        const response = await instance.get(`${API_BASE_URL}/getDigiGoAccount/${this.userId}`);

        if (response.status === 200 && response.data && typeof response.data === 'string') {
          this.isLinked = true;
          this.linkedDigigoEmail = response.data;
        } else if (response.status === 204) {
          this.isLinked = false;
          this.linkedDigigoEmail = "";
        } else {
          this.isLinked = false;
          this.linkedDigigoEmail = "";
          this.statusMessage = `Réponse inattendue (${response.status}) ou format de données incorrect lors de la vérification du statut DigiGo.`;
          this.statusType = "error";
        }
      } catch (error) {
        this.isLinked = false;
        this.linkedDigigoEmail = "";
        this.statusType = "error";
        const errorData = error.response?.data;
        const backendMessage =
          errorData?.message ||
          errorData?.title ||
          (typeof errorData === "string" ? errorData : null);

        if (error.response) {
          if (error.response.status === 401) {
            this.statusMessage = "Session expirée ou non autorisé. Veuillez vous reconnecter.";
          } else if (error.response.status === 404) {
            this.statusMessage = `Service de vérification DigiGo non trouvé (404) ou compte non lié pour cet utilisateur. ${backendMessage || ''}`.trim();
          } else {
            this.statusMessage = `Erreur serveur (${error.response.status}) lors de la vérification du statut DigiGo: ${backendMessage || 'Impossible de récupérer le statut.'}`;
          }
        } else if (error.request) {
          this.statusMessage = "Erreur réseau lors de la vérification du statut DigiGo. Vérifiez votre connexion.";
        } else {
          this.statusMessage = `Erreur technique inattendue lors de la vérification: ${error.message || 'Contactez le support.'}`;
        }
        console.error("Error checking DigiGo link status:", error);
      } finally {
        this.initialCheckLoading = false;
      }
    },

    async linkDigigoAccount() {
      this.statusMessage = "";
      this.statusType = "";

      if (!this.digigoEmail || !/\S+@\S+\.\S+/.test(this.digigoEmail)) {
        this.statusMessage = "Veuillez entrer une adresse e-mail DigiGo valide.";
        this.statusType = "error";
        return;
      }

      if (!this._isUserAuthenticated()) {
          this.isLoading = false; // Ensure loader is stopped
          return;
      }

      if (!this.userId) {
        this.statusMessage = "ID utilisateur non disponible. Impossible de lier le compte DigiGo.";
        this.statusType = "error";
        this.isLoading = false;
        return;
      }
      this.isLoading = true;

      try {
        const response = await instance.post(
          `${API_BASE_URL}/AddDigigoAccount/${encodeURIComponent(this.digigoEmail)}/user/${this.userId}`,
          {} // Empty body if email and userId are in path
        );

        if (response.status === 200 || response.status === 201) {
          this.statusMessage = "Votre compte NeoSign a été lié avec succès à DigiGo.";
          this.statusType = "success";
          this.isLinked = true;
          this.linkedDigigoEmail = this.digigoEmail;
          this.digigoEmail = "";
        } else {
          this.statusMessage = `Réponse inattendue (${response.status}) lors de la liaison.`;
          this.statusType = "error";
        }
      } catch (error) {
        this.statusType = "error";
        const errorData = error.response?.data;
        const backendMessage =
          errorData?.message ||
          errorData?.title ||
          (typeof errorData === "string" ? errorData : null);

        if (error.response) {
          if (error.response.status === 400) {
            this.statusMessage = `Échec de la liaison (requête invalide): ${backendMessage || "Vérifiez l'adresse e-mail fournie."}`;
          } else if (error.response.status === 401) {
            this.statusMessage = "Non autorisé ou session expirée. Veuillez vous reconnecter.";
          } else if (error.response.status === 409) {
            this.statusMessage = `Conflit: ${backendMessage || "Cet e-mail DigiGo est peut-être déjà utilisé ou lié à un autre compte."}`;
          } else if (error.response.status === 404) {
             this.statusMessage = `Ressource non trouvée (${error.response.status}): ${ backendMessage || "L'e-mail DigiGo spécifié n'existe pas, l'utilisateur n'a pas été trouvé, ou le service est indisponible."}`;
          } else {
            this.statusMessage = `Erreur serveur (${error.response.status}) lors de la liaison: ${backendMessage || 'Impossible de traiter la demande.'}`;
          }
        } else if (error.request) {
          this.statusMessage = "Erreur réseau. Impossible de contacter le serveur pour lier le compte.";
        } else {
          this.statusMessage = `Une erreur technique est survenue lors de la liaison: ${error.message || 'Veuillez réessayer.'}`;
        }
        console.error("Error linking DigiGo account:", error);
      } finally {
        this.isLoading = false;
      }
    },

    confirmUnlink() {
      if (
        window.confirm(
          `Êtes-vous sûr de vouloir délier le compte DigiGo : ${this.linkedDigigoEmail} ?`
        )
      ) {
        this.unlinkDigigoAccount();
      }
    },

    async unlinkDigigoAccount() {
      this.statusMessage = "";
      this.statusType = "";

      if (!this._isUserAuthenticated()) {
          this.isUnlinking = false; // Ensure loader is stopped
          return;
      }

      if (!this.userId) {
        this.statusMessage = "ID utilisateur non disponible. Impossible de délier le compte DigiGo.";
        this.statusType = "error";
        this.isUnlinking = false;
        return;
      }
      this.isUnlinking = true;

      try {
        const response = await instance.delete(`${API_BASE_URL}/deleteAccountDigigo/${this.userId}`);

        if (response.status === 200 || response.status === 204) { 
          this.statusMessage = "Le compte DigiGo a été délié avec succès.";
          this.statusType = "success";
          this.isLinked = false;
          this.linkedDigigoEmail = "";
        } else {
          this.statusMessage = `Réponse inattendue (${response.status}) lors de la déliaison.`;
          this.statusType = "error";
        }
      } catch (error) {
        this.statusType = "error";
        const errorData = error.response?.data;
        const backendMessage =
          errorData?.message ||
          errorData?.title ||
          (typeof errorData === "string" ? errorData : null);

        if (error.response) {
          if (error.response.status === 401) {
            this.statusMessage = "Non autorisé ou session expirée. Veuillez vous reconnecter.";
          } else if (error.response.status === 404) {
            this.statusMessage = `Impossible de délier: ${backendMessage || "Le lien avec le compte DigiGo ou l'utilisateur n'a pas été trouvé."}`;
          }
           else {
            this.statusMessage = `Échec de la déconnexion (${error.response.status}): ${backendMessage || 'Impossible de traiter la demande.'}`;
          }
        } else if (error.request) {
          this.statusMessage = "Erreur réseau. Impossible de contacter le serveur pour délier le compte.";
        } else {
          this.statusMessage = `Une erreur technique est survenue lors de la déconnexion: ${error.message || 'Veuillez réessayer.'}`;
        }
        console.error("Error unlinking DigiGo account:", error);
      } finally {
        this.isUnlinking = false;
      }
    },
  },
};
</script>

<style scoped>
.form-input {
  @apply block w-full py-3 px-4 border border-gray-300 rounded-lg text-sm sm:text-base shadow-sm placeholder-gray-400;
  @apply focus:outline-none focus:ring-2 focus:ring-offset-1 focus:ring-[#3498DB] focus:border-[#3498DB];
  @apply transition duration-150 ease-in-out;
  @apply disabled:bg-gray-100 disabled:text-gray-500 disabled:cursor-not-allowed;
}

/* For info messages if you decide to use statusType: 'info' */
.bg-blue-50 {
  background-color: #eff6ff; /* Tailwind's blue-50 */
}
.border-blue-200 {
  border-color: #bfdbfe; /* Tailwind's blue-200 */
}
.text-blue-800 {
  color: #1e40af; /* Tailwind's blue-800 */
}
</style>