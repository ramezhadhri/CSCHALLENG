<template>
    <div class="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div class="max-w-xl w-full bg-white p-8 sm:p-10 lg:p-12 rounded-xl shadow-lg space-y-8 border border-gray-200">
        <div>
          <router-link to="/" class="flex justify-center">
            <span class="text-4xl sm:text-5xl font-bold text-[#3498DB]">
              Neo<span class="text-[#2ECC71]">Sign</span>
            </span>
          </router-link>
        </div>
  
        <div class="text-center">
          <h2 class="mt-6 text-2xl sm:text-3xl font-extrabold text-gray-900">
            Finalisez votre inscription
          </h2>
          <p v-if="registrationEmail" class="mt-2 text-sm text-gray-600">
            Création du compte pour <span class="font-medium">{{ registrationEmail }}</span>
          </p>
          <p v-else-if="!routeError" class="mt-2 text-sm text-gray-400 animate-pulse">
            Chargement de l'email...
          </p>
          <p v-else class="mt-2 text-sm text-red-600">
            {{ routeError }}
          </p>
        </div>
  
        <div v-if="error" class="bg-red-50 border border-red-200 text-red-800 p-3 rounded-md text-center text-sm font-medium shadow-sm">
          {{ error }}
        </div>
  
        <div v-if="successMessage" class="bg-green-50 border border-green-200 text-green-800 p-3 rounded-md text-center text-sm font-medium shadow-sm">
          {{ successMessage }}
        </div>
  
        <form class="mt-8 space-y-6" @submit.prevent="register" novalidate>
          <div class="space-y-4">
            <!-- Row 1: First Name & Last Name -->
            <div class="grid grid-cols-1 gap-y-4 gap-x-4 sm:grid-cols-2">
              <div>
                <label for="first-name" class="sr-only">Prénom</label>
                <input
                  id="first-name"
                  name="firstName"
                  type="text"
                  autocomplete="given-name"
                  required
                  v-model.trim="form.firstName"
                  :disabled="isLoading || !registrationEmail"
                  class="appearance-none relative block w-full px-4 py-3 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-md focus:outline-none focus:ring-2 focus:ring-offset-1 focus:ring-[#3498DB] focus:border-[#3498DB] focus:z-10 sm:text-sm disabled:bg-gray-100 disabled:cursor-not-allowed"
                  placeholder="Prénom"
                  aria-label="Prénom"
                />
              </div>
              <div>
                <label for="last-name" class="sr-only">Nom</label>
                <input
                  id="last-name"
                  name="lastName"
                  type="text"
                  autocomplete="family-name"
                  required
                  v-model.trim="form.lastName"
                  :disabled="isLoading || !registrationEmail"
                  class="appearance-none relative block w-full px-4 py-3 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-md focus:outline-none focus:ring-2 focus:ring-offset-1 focus:ring-[#3498DB] focus:border-[#3498DB] focus:z-10 sm:text-sm disabled:bg-gray-100 disabled:cursor-not-allowed"
                  placeholder="Nom"
                  aria-label="Nom"
                />
              </div>
            </div>
  
            <!-- Row 2: Phone Number -->
            <div>
               <label for="numero-tel" class="sr-only">Numéro de téléphone</label>
               <input
                 id="numero-tel"
                 name="numeroTel"
                 type="tel"
                 autocomplete="tel"
                 required
                 v-model.trim="form.numeroTel"
                 :disabled="isLoading || !registrationEmail"
                 class="appearance-none relative block w-full px-4 py-3 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-md focus:outline-none focus:ring-2 focus:ring-offset-1 focus:ring-[#3498DB] focus:border-[#3498DB] focus:z-10 sm:text-sm disabled:bg-gray-100 disabled:cursor-not-allowed"
                 placeholder="Numéro de téléphone"
                 aria-label="Numéro de téléphone"
               />
            </div>
  
  
            <!-- Row 3: Password & Confirm Password -->
            <div class="grid grid-cols-1 gap-y-4 gap-x-4 sm:grid-cols-2">
              <div>
                <label for="password" class="sr-only">Mot de passe</label>
                <input
                  id="password"
                  name="password"
                  type="password"
                  autocomplete="new-password"
                  required
                  v-model="form.password"
                  :disabled="isLoading || !registrationEmail"
                  class="appearance-none relative block w-full px-4 py-3 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-md focus:outline-none focus:ring-2 focus:ring-offset-1 focus:ring-[#3498DB] focus:border-[#3498DB] focus:z-10 sm:text-sm disabled:bg-gray-100 disabled:cursor-not-allowed"
                  placeholder="Mot de passe"
                  aria-label="Mot de passe"
                />
              </div>
              <div>
                <label for="confirm-password" class="sr-only">Confirmer le mot de passe</label>
                <input
                  id="confirm-password"
                  name="confirmPassword"
                  type="password"
                  autocomplete="new-password"
                  required
                  v-model="form.confirmPassword"
                  :disabled="isLoading || !registrationEmail"
                  class="appearance-none relative block w-full px-4 py-3 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-md focus:outline-none focus:ring-2 focus:ring-offset-1 focus:ring-[#3498DB] focus:border-[#3498DB] focus:z-10 sm:text-sm disabled:bg-gray-100 disabled:cursor-not-allowed"
                  placeholder="Confirmer le mot de passe"
                  aria-label="Confirmer le mot de passe"
                />
              </div>
            </div>
          </div>
  
          <div>
            <button type="submit" class="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-[#2ECC71] hover:bg-[#27ae60] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#2ECC71] transition duration-150 ease-in-out disabled:opacity-50 disabled:cursor-not-allowed" :disabled="isLoading || !isFormValid || !registrationEmail || routeError">
              <span class="absolute left-0 inset-y-0 flex items-center pl-3" v-if="isLoading">
                <svg class="h-5 w-5 text-green-100 animate-spin" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                  <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
              </span>
              <span v-if="isLoading">Inscription en cours...</span>
              <span v-else>Confirmer</span>
            </button>
          </div>
        </form>
  
       
      </div>
    </div>
  </template>
  
  <script>
  import axios from "../util/axios.js";
  
  export default {
    name: "Registre",
    data() {
      return {
        registrationEmail: null,
        form: {
          lastName: "",
          firstName: "",
          numeroTel: "",
          password: "",
          confirmPassword: ""
        },
        isLoading: false,
        error: null,
        successMessage: null,
        routeError: null
      };
    },
    computed: {
      isFormValid() {
        return this.form.firstName &&
               this.form.lastName &&
               this.form.numeroTel &&
               this.form.password &&
               this.form.confirmPassword &&
               this.form.password === this.form.confirmPassword;
      }
    },
    created() {
      const routeEmail = this.$route.params.email;
  
      if (routeEmail) {
        this.registrationEmail = decodeURIComponent(routeEmail);
        
      } else {
        
        this.routeError = "L'adresse e-mail est manquante dans l'URL. Impossible de s'inscrire.";
      }
    },
    methods: {
      async register() {
        if (!this.registrationEmail) {
          this.error = "Erreur: Impossible de déterminer l'email pour l'inscription.";
          return;
        }
  
        this.isLoading = true;
        this.error = null;
        this.successMessage = null;
  
        if (!this.isFormValid) {
           if (this.form.password !== this.form.confirmPassword) {
              this.error = "Les mots de passe ne correspondent pas.";
           } else {
               this.error = "Veuillez remplir tous les champs requis.";
           }
          this.isLoading = false;
          return;
        }
  
        
        const payload = {
          lastName: this.form.lastName,
          firstName: this.form.firstName,
          numeroTel: this.form.numeroTel,
          password: this.form.password,
        };
  
       
  
        try {
           await axios.post(`/api/Authen/${encodeURIComponent(this.registrationEmail)}/Registre`, payload).then(()=>{
            this.successMessage = "Inscription réussie ! Vous allez être redirigé vers la page de connexion.";
            this.isLoading = true;
            setTimeout(() => {
              this.$router.push('/login');
            }, 2500);
           }).catch(()=>{
            this.error = `error user not found create a accout again`;
            
            setTimeout(() => {
              this.$router.push('/signup');
            }, 2500);
            this.isLoading = false;
           });
         
  
         
        } catch (err) {
          console.error("Error during registration:", err);
          this.error = "Une erreur s'est produite lors de l'inscription.";
  
          
          this.isLoading = false;
        }
      },
    },
  };
  </script>
  
  <style scoped>
  /* No additional styles needed for this layout with Tailwind */
  </style>