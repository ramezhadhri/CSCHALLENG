<template>
  <div
    class="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8"
  >
    <div
      class="max-w-2xl w-full bg-white p-6 sm:p-8 lg:p-10 rounded-xl shadow-lg space-y-8 border border-gray-200"
    >
      <div class="text-center">
        <h2 class="text-2xl sm:text-3xl font-bold text-gray-800">
          Changer votre mot de passe
        </h2>
      </div>

      <div
        v-if="statusMessage"
        :class="[
          'p-3 rounded-md text-center text-sm font-medium shadow-sm',
          statusType === 'success'
            ? 'bg-green-50 border border-green-200 text-green-800'
            : 'bg-red-50 border border-red-200 text-red-800',
        ]"
      >
        {{ statusMessage }}
      </div>

      <form @submit.prevent="changePassword" class="space-y-6">
        <div>
          <label
            for="current-password"
            class="block text-sm font-medium text-gray-700 mb-1"
            >Mot de passe actuel</label
          >
          <input
            id="current-password"
            name="currentPassword"
            type="password"
            required
            v-model="currentPassword"
            class="form-input"
            placeholder="••••••••"
          />
          <div class="text-right mt-1">
            <router-link
              to="/forgot-password"
              class="text-xs font-medium text-[#3498DB] hover:text-[#2980B9] hover:underline"
            >
              Mot de passe oublié ?
            </router-link>
          </div>
        </div>

        <div
          class="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-6 border-t border-gray-200 pt-6"
        >
          <div class="space-y-3">
            <label
              for="new-password"
              class="block text-sm font-medium text-gray-700"
              >Nouveau mot de passe</label
            >
            <input
              id="new-password"
              name="newPassword"
              type="password"
              required
              v-model="password"
              @input="checkPasswordStrength"
              class="form-input"
              placeholder="••••••••"
            />

            <div>
              <div class="flex mt-2 -mx-1">
                <div
                  v-for="(segment, index) in segments"
                  :key="index"
                  :class="[
                    'h-1.5 flex-auto rounded-full mx-0.5 transition-colors duration-200',
                    segment.class,
                  ]"
                ></div>
              </div>
              <div class="mt-2 flex justify-between items-center">
                <span class="text-xs text-gray-500">Force:</span>
                <span
                  :class="['text-xs font-semibold', strengthLevelText.color]"
                  >{{ strengthLevelText.text }}</span
                >
              </div>
            </div>

            <div>
              <h4 class="mt-2 mb-1 text-xs font-semibold text-gray-700">
                Le mot de passe doit contenir:
              </h4>
              <ul class="space-y-0.5 text-xs text-gray-500">
                <li
                  v-for="(status, key) in passwordMeetsCriteria"
                  :key="key"
                  :class="[
                    'flex items-center gap-x-1.5 transition-colors duration-200',
                    status ? 'text-green-600' : 'text-gray-400',
                  ]"
                >
                  <svg
                    v-if="status"
                    xmlns="http://www.w3.org/2000/svg"
                    class="h-3.5 w-3.5 flex-shrink-0"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    <path
                      fill-rule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                      clip-rule="evenodd"
                    />
                  </svg>
                  <svg
                    v-else
                    xmlns="http://www.w3.org/2000/svg"
                    class="h-3.5 w-3.5 flex-shrink-0"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke-width="2"
                    stroke="currentColor"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                  <span>{{ criteriaText[key] }}</span>
                </li>
              </ul>
            </div>
          </div>

          <div class="space-y-3">
            <label
              for="confirm-password"
              class="block text-sm font-medium text-gray-700"
              >Confirmer le mot de passe</label
            >
            <input
              id="confirm-password"
              name="confirmPassword"
              type="password"
              required
              v-model="confirmPassword"
              @input="validatePassword"
              class="form-input"
              placeholder="••••••••"
            />
            <p v-if="errorMessage" class="mt-1 text-xs text-red-600">
              {{ errorMessage }}
            </p>
          </div>
        </div>

        <div class="pt-4">
          <button
            type="submit"
            class="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-medium rounded-md text-white focus:outline-none focus:ring-2 focus:ring-offset-2 transition duration-150 ease-in-out disabled:opacity-60"
            :class="
              isPasswordValidAndConfirmed
                ? 'bg-green-600 hover:bg-green-700 focus:ring-green-500'
                : 'bg-gray-400 cursor-not-allowed'
            "
            :disabled="isLoading || !isPasswordValidAndConfirmed"
          >
            <span
              class="absolute left-0 inset-y-0 flex items-center pl-3"
              v-if="isLoading"
            >
              <svg
                class="h-5 w-5 text-gray-100 animate-spin"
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
            <span v-if="isLoading">Modification en cours...</span>
            <span v-else>Modifier le mot de passe</span>
          </button>
        </div>
      </form>
    </div>
  </div>
</template>

<script>
import instance from "../util/axios";

export default {
  name: "Password",
  data() {
    return {
      currentPassword: "",
      password: "",
      confirmPassword: "",
      errorMessage: "",
      strengthLevel: 0,
      isLoading: false,
      statusMessage: "",
      statusType: "error",
      passwordMeetsCriteria: {
        minLength: false,
        lowercase: false,
        uppercase: false,
        numbers: false,
        specialCharacters: false,
      },
      criteriaText: {
        minLength: "Minimum 8 caractères.",
        lowercase: "Contient des minuscules (a-z).",
        uppercase: "Contient des majuscules (A-Z).",
        numbers: "Contient des chiffres (0-9).",
        specialCharacters: "Contient des symboles (!@#...).",
      },
    };
  },
  computed: {
    strengthLevelText() {
      const levels = [
        { text: "Vide", color: "text-gray-500" },
        { text: "Très Faible", color: "text-red-500" },
        { text: "Faible", color: "text-orange-500" },
        { text: "Moyen", color: "text-yellow-500" },
        { text: "Fort", color: "text-blue-500" },
        { text: "Très Fort", color: "text-green-600" },
      ];
      const levelIndex = Math.max(
        0,
        Math.min(this.strengthLevel, levels.length - 1)
      );
      return levels[levelIndex];
    },
    segments() {
      const colors = [
        "bg-gray-200",
        "bg-red-400",
        "bg-orange-400",
        "bg-yellow-400",
        "bg-blue-400",
        "bg-green-500",
      ];
      return Array(5)
        .fill(null)
        .map((_, index) => {
          const isActive = index < this.strengthLevel;
          const colorClass = isActive ? colors[this.strengthLevel] : colors[0];
          return { class: colorClass + " opacity-100" };
        });
    },
    isPasswordStrongEnough() {
      return (
        this.strengthLevel >= 3 &&
        Object.values(this.passwordMeetsCriteria).every((status) => status)
      );
    },
    isPasswordValidAndConfirmed() {
      return (
        this.isPasswordStrongEnough &&
        this.password === this.confirmPassword &&
        !this.errorMessage
      );
    },
  },
  methods: {
    resetForm() {
      this.currentPassword = "";
      this.password = "";
      this.confirmPassword = "";
      this.errorMessage = "";
      this.strengthLevel = 0;
      this.passwordMeetsCriteria = {
        minLength: false,
        lowercase: false,
        uppercase: false,
        numbers: false,
        specialCharacters: false,
      };
    },
    checkPasswordStrength() {
      const pwd = this.password;
      if (!pwd) {
        this.strengthLevel = 0;
        this.passwordMeetsCriteria = {
          minLength: false,
          lowercase: false,
          uppercase: false,
          numbers: false,
          specialCharacters: false,
        };
        this.validatePassword();
        return;
      }

      this.passwordMeetsCriteria = {
        minLength: pwd.length >= 8,
        lowercase: /[a-z]/.test(pwd),
        uppercase: /[A-Z]/.test(pwd),
        numbers: /[0-9]/.test(pwd),
        specialCharacters: /[!@#$%^&*(),.?":{}|<>]/.test(pwd),
      };
      this.strengthLevel = Object.values(this.passwordMeetsCriteria).filter(
        Boolean
      ).length;

      this.validatePassword();
    },
    validatePassword() {
      if (this.confirmPassword && this.password !== this.confirmPassword) {
        this.errorMessage = "Les mots de passe ne correspondent pas.";
      } else {
        this.errorMessage = "";
      }
    },
    async changePassword() {
      this.statusMessage = "";
      this.isLoading = true;

      if (!this.currentPassword) {
        this.statusMessage = "Veuillez entrer votre mot de passe actuel.";
        this.statusType = "error";
        this.isLoading = false;
        return;
      }
      if (!this.isPasswordValidAndConfirmed) {
        this.statusMessage =
          "Veuillez vérifier le nouveau mot de passe. Assurez-vous qu'il respecte les critères et que la confirmation correspond.";
        this.statusType = "error";
        this.isLoading = false;
        return;
      }

      const dataToSend = {
        currentPassword: this.currentPassword,
        newPassword: this.password,
      };


      try {
        const response = await instance.post(
          "/api/User/ChangePasword",
          dataToSend
        );


        if (response.status === 200 || response.status === 204) {
          this.statusMessage = "Votre mot de passe a été modifié avec succès.";
          this.statusType = "success";
          this.resetForm();
        } else {
          throw new Error(`Statut inattendu de l'API: ${response.status}`);
        }
      } catch (error) {
        this.statusType = "error";
        if (error.response) {
          if (error.response.status === 400) {
            this.statusMessage = `Échec de la modification: ${
              error.response.data?.message ||
              "Mot de passe actuel incorrect ou nouveau mot de passe invalide."
            }`;
          } else if (error.response.status === 401) {
            this.statusMessage = "Non autorisé. Veuillez vous reconnecter.";
          } else {
            this.statusMessage = `Erreur serveur (${error.response.status}). Impossible de modifier le mot de passe.`;
          }
        } else if (error.request) {
          this.statusMessage =
            "Erreur réseau. Impossible de contacter le serveur.";
        } else {
          this.statusMessage = "Une erreur technique est survenue.";
        }
      } finally {
        this.isLoading = false;
      }
    },
  },
};
</script>

<style scoped>
.form-input {
  @apply block w-full py-2.5 sm:py-3 px-4 border border-gray-300 rounded-md text-sm shadow-sm placeholder-gray-400;
  @apply focus:outline-none focus:ring-2 focus:ring-offset-1 focus:ring-[#3498DB] focus:border-[#3498DB];
  @apply transition duration-150 ease-in-out;
}
</style>