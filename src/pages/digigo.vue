<template>
  <div class="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
    <div class="max-w-lg w-full bg-white p-6 sm:p-8 lg:p-10 rounded-xl shadow-lg space-y-8 border border-gray-200">

      <div class="text-center">
        <h2 class="text-2xl sm:text-3xl font-bold text-gray-800">
          Lier votre compte DigiGo
        </h2>
      </div>

      <div class="flex flex-col items-center text-center space-y-4">
        <img :src="DigigoLOGO" alt="Logo DiGIGO" class="w-36 h-auto" />
         <p class="text-sm text-gray-600 max-w-md">
          Pour utiliser certaines fonctionnalités avancées de signature, veuillez lier votre compte NeoSign en entrant l'adresse e-mail associée à votre identité numérique DigiGo.
        </p>
      </div>

      <div v-if="statusMessage" :class="['p-3 rounded-md text-center text-sm font-medium shadow-sm', statusType === 'success' ? 'bg-green-50 border border-green-200 text-green-800' : 'bg-red-50 border border-red-200 text-red-800']">
         {{ statusMessage }}
       </div>

      <form @submit.prevent="confirmDigigoLink" class="space-y-6">

        <div>
           <label for="digigo-email" class="block text-sm font-medium text-gray-700 mb-1">E-mail du compte DigiGo</label>
           <input
             id="digigo-email"
             name="digigoEmail"
             type="email"
             required
             v-model.trim="digigoEmail"
             class="form-input w-full"
             placeholder="exemple@digigo.tn"
             :disabled="isLinked"
             :readonly="isLinked"
            />
        </div>

         <div>
             <button type="submit"
                 class="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-medium rounded-md text-white focus:outline-none focus:ring-2 focus:ring-offset-2 transition duration-150 ease-in-out disabled:opacity-60"
                  :class="!isLinked ? 'bg-[#3498DB] hover:bg-[#2980B9] focus:ring-[#3498DB]' : 'bg-gray-400 cursor-not-allowed'"
                 :disabled="isLoading || !digigoEmail || isLinked"
              >

                <span class="absolute left-0 inset-y-0 flex items-center pl-3" v-if="isLoading">
                   <svg class="h-5 w-5 text-blue-100 animate-spin" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                      <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                 </span>
                 <span v-if="isLoading">Confirmation en cours...</span>
                  <span v-else-if="isLinked">Compte déjà lié</span>
                  <span v-else>Confirmer et Lier</span>
            </button>
        </div>

      </form>

      <div v-if="isLinked && !isLoading" class="text-center text-sm text-green-700 border-t border-gray-200 pt-4">
           <p>Votre compte est correctement lié à l'adresse e-mail DigiGo.</p>
      </div>

    </div>
  </div>
</template>

<script>
import DigigoLOGO from "../assets/digigilogo.png";
import axios from "../util/axios";

export default {
  name: "certifDigigo",
  data() {
    return {
      DigigoLOGO,
      digigoEmail: "",
      isLoading: false,
      statusMessage: '',
      statusType: 'error',
      isLinked: false,
    };
  },
  mounted() {
    
  },
  methods: {
     

    async confirmDigigoLink() {
      this.statusMessage = '';
      if (!this.digigoEmail || !/\S+@\S+\.\S+/.test(this.digigoEmail)) {
          this.statusMessage = "Veuillez entrer une adresse e-mail DigiGo valide.";
          this.statusType = 'error';
          return;
      }

      this.isLoading = true;

      try {
          const response = await axios.post('/protected-resource/User/link-digigo', {
             digigoEmail: this.digigoEmail
          });

          if (response.status === 200 || response.status === 201) {
              this.statusMessage = "Votre compte NeoSign a été lié avec succès à votre compte DigiGo.";
              this.statusType = 'success';
              this.isLinked = true;
          } else {
              throw new Error(`Statut inattendu de l'API: ${response.status}`);
           }

      } catch (error) {
          this.statusType = 'error';
         if (error.response) {
             if (error.response.status === 400) {
                 this.statusMessage = `Échec de la liaison: ${error.response.data?.message || 'Adresse e-mail DigiGo invalide ou déjà utilisée.'}`;
              } else if (error.response.status === 401) {
                  this.statusMessage = "Non autorisé. Veuillez vous reconnecter.";
              } else {
                  this.statusMessage = `Erreur serveur (${error.response.status}). Impossible de lier le compte.`;
              }
         } else if (error.request) {
             this.statusMessage = "Erreur réseau. Impossible de contacter le serveur.";
         } else {
             this.statusMessage = "Une erreur technique est survenue.";
          }
          this.isLinked = false;
      } finally {
          this.isLoading = false;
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
  @apply disabled:bg-gray-100 disabled:cursor-not-allowed; /* Add disabled styles */
}
</style>