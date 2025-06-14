<template>
  <section class="py-12 md:py-16 bg-gradient-to-br from-slate-50 via-white to-sky-100">
    <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
     

      <div class="max-w-3xl mx-auto bg-white rounded-xl shadow-2xl overflow-hidden">
        <div class="p-6 sm:p-8 md:p-10">
          <div class="text-center mb-6 md:mb-8">
            <h1 class="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800 tracking-tight">
              {{ title }}
            </h1>
          </div>
           <div class="text-center mb-10 md:mb-16">
        <p class="mt-3 md:mt-4 text-base sm:text-lg md:text-xl text-gray-600 max-w-2xl mx-auto">
          Veuillez décrire votre demande ci-dessous. Nous sommes là pour vous aider.
        </p>
      </div>
          <form @submit.prevent="sendEmail" class="space-y-6">
            <div>
              <h2 class="text-xl font-semibold text-gray-700 mb-5 border-b pb-3">Vos Informations</h2>
              <div v-if="isLoadingUserInfo" class="text-center py-4">
                <svg class="animate-spin h-6 w-6 text-sky-600 mx-auto" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                  <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                <p class="text-sm text-gray-500 mt-2">Chargement de vos informations...</p>
              </div>
              <div v-else-if="userInfoError" class="my-3 p-3 bg-red-50 text-red-700 border border-red-200 rounded-md text-sm">
                {{ userInfoError }}
              </div>
              <div v-else>
                <div class="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-5">
                  <div>
                    <label for="first_name" class="block text-sm font-medium text-gray-700 mb-1">Prénom</label>
                    <input v-model="form.first_name" type="text" id="first_name" name="first_name" required disabled
                      class="block w-full rounded-md border-gray-300 bg-gray-100 shadow-sm p-3 focus:border-sky-500 focus:ring-sky-500 text-sm" />
                  </div>
                  <div>
                    <label for="last_name" class="block text-sm font-medium text-gray-700 mb-1">Nom</label>
                    <input v-model="form.last_name" type="text" id="last_name" name="last_name" required disabled
                      class="block w-full rounded-md border-gray-300 bg-gray-100 shadow-sm p-3 focus:border-sky-500 focus:ring-sky-500 text-sm" />
                  </div>
                </div>
                <div class="mt-5">
                  <label for="email" class="block text-sm font-medium text-gray-700 mb-1">Adresse E-mail</label>
                  <input v-model="form.email" type="email" id="email" name="email" required disabled
                    class="block w-full rounded-md border-gray-300 bg-gray-100 shadow-sm p-3 focus:border-sky-500 focus:ring-sky-500 text-sm" />
                </div>
              </div>
            </div>

            <div>
              <h2 class="text-xl font-semibold text-gray-700 mb-5 border-b pb-3 pt-3">Votre Message</h2>
              <div>
                <label for="subject" class="block text-sm font-medium text-gray-700 mb-1">Sujet</label>
                <input v-model="form.subject" type="text" id="subject" name="subject" required
                  placeholder="Ex: Demande d'information sur..."
                  class="block w-full rounded-md border-gray-300 bg-gray-50 shadow-sm p-3 focus:border-sky-500 focus:ring-sky-500 text-sm" />
              </div>
              <div class="mt-5">
                <label for="message" class="block text-sm font-medium text-gray-700 mb-1">Message</label>
                <textarea v-model="form.message" id="message" name="message" rows="5" required
                  placeholder="Écrivez votre message ici..."
                  class="block w-full rounded-md border-gray-300 bg-gray-50 shadow-sm p-3 text-sm focus:border-sky-500 focus:ring-sky-500"></textarea>
              </div>
            </div>

            <div class="pt-2">
              <!-- reCAPTCHA div removed -->
              <button :disabled="isSending || isLoadingUserInfo || !!userInfoError" type="submit"
                class="w-full flex justify-center items-center px-6 py-3 border border-transparent rounded-md shadow-sm text-base font-medium text-white bg-sky-600 hover:bg-sky-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-sky-500 disabled:opacity-70 disabled:cursor-not-allowed transition-colors mt-6"> 
                <svg v-if="isSending" class="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                  <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                {{ isSending ? 'Envoi en cours...' : 'Envoyer le Message' }}
              </button>
            </div>

            <div v-if="isSuccess" class="mt-5 rounded-md bg-green-50 p-4">
              <div class="flex">
                <div class="flex-shrink-0">
                  <svg class="h-5 w-5 text-green-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                    <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd" />
                  </svg>
                </div>
                <div class="ml-3">
                  <p class="text-sm font-medium text-green-800">Message envoyé avec succès !</p>
                  <p class="mt-1 text-sm text-green-700">Merci, nous apprécions grandement vos commentaires.</p>
                </div>
              </div>
            </div>
             <div v-if="submitError" class="mt-5 rounded-md bg-red-50 p-4 text-sm text-red-700" role="alert">
              <div class="flex">
                <div class="flex-shrink-0">
                    <svg class="h-5 w-5 text-red-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                        <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 101.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clip-rule="evenodd" />
                    </svg>
                </div>
                <div class="ml-3">
                    <p class="text-sm font-medium text-red-800">Erreur lors de l'envoi!</p>
                    <p class="mt-1 text-sm text-red-700">{{ submitError }}</p>
                </div>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
import { ref, onMounted } from 'vue';
import instance from '../util/axios'; 
// import { useRouter } from 'vue-router';

export default {
  name: 'ContactUsPage',
  setup() {
    // const router = useRouter(); 

    const form = ref({
      first_name: '',
      last_name: '',
      email: '',
      subject: '',
      message: ''
    });
    const isLoadingUserInfo = ref(true);
    const userInfoError = ref(null);
    const isSending = ref(false);
    const isSuccess = ref(false);
    const submitError = ref(null);
    const title = ref('Contactez-Nous');

    const logout = () => {
      console.log("Attempting to logout...");
      localStorage.removeItem('authToken'); 
      alert("Votre session a expiré ou une erreur d'authentification est survenue. Vous allez être déconnecté.");
      window.location.href = '/login'; 
    };

    const loadUserInfo = async () => {
      isLoadingUserInfo.value = true;
      userInfoError.value = null;
      try {
        const response = await instance.get("/protected-resource/User");
        const data = response.data;
        form.value.first_name = data?.firstName || '';
        form.value.last_name = data?.lastName || '';
        form.value.email = data?.email || '';

        if (!form.value.first_name && !form.value.last_name && !form.value.email) {
            userInfoError.value = "Vos informations n'ont pas pu être chargées complètement. Veuillez réessayer plus tard ou contacter le support si le problème persiste.";
        }

      } catch (error) {
        console.error("Error fetching user info:", error);
        if (error.response && error.response.status === 401) {
          userInfoError.value = "Votre session a expiré. Veuillez vous reconnecter.";
          logout(); 
        } else {
          userInfoError.value = "Impossible de charger vos informations pour le moment. Veuillez vérifier votre connexion et réessayer.";
        }
        form.value.first_name = 'Non disponible';
        form.value.last_name = 'Non disponible';
        form.value.email = 'Non disponible';
      } finally {
        isLoadingUserInfo.value = false;
      }
    };
    
    onMounted(async () => {
      await loadUserInfo();
      // reCAPTCHA script loading removed
    });

    const sendEmail = async () => {
      isSending.value = true;
      isSuccess.value = false;
      submitError.value = null;

      // reCAPTCHA validation and script loading logic removed

      const contactApiEndpoint = '/api/send-contact-email'; 

      try {
        const payload = {
          firstName: form.value.first_name,
          lastName: form.value.last_name,
          email: form.value.email,
          subject: form.value.subject,
          message: form.value.message,
          // 'g-recaptcha-response' removed from payload
        };
        
        console.log("Simulating email send with payload:", payload);
        await new Promise(resolve => setTimeout(resolve, 2000)); 

        isSuccess.value = true;
        form.value.subject = ''; 
        form.value.message = '';
        // reCAPTCHA reset removed
        
        setTimeout(() => { isSuccess.value = false; }, 5000);

      } catch (error) {
        console.error("Error sending email:", error);
        submitError.value = error.response?.data?.message || "Échec de l'envoi du message. Veuillez réessayer plus tard ou contacter le support.";
        // reCAPTCHA reset removed
      } finally {
        isSending.value = false;
      }
    };

    return {
      form,
      isLoadingUserInfo,
      userInfoError,
      isSending,
      isSuccess,
      submitError,
      sendEmail,
      title
    };
  }
};
</script>

<style scoped>
/* No reCAPTCHA specific styles needed now */
</style>