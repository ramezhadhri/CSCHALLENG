<template>
  <div class="">
    <!-- Notifications -->
    <div class="fixed top-4 left-1/2 transform -translate-x-1/2 z-50 space-y-3 w-96 max-w-full">
       <div v-if="fetchError" class="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative shadow-md" role="alert">
            <strong class="font-bold">Erreur de chargement!</strong>
            <span class="block sm:inline ml-1"> {{ fetchErrorMessage || 'Impossible de charger les données initiales.' }}</span>
             <button @click="clearFetchError" class="absolute top-0 bottom-0 right-0 px-4 py-3"><span>×</span></button>
       </div>
       <div v-if="sendError" class="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative shadow-md" role="alert">
            <strong class="font-bold">Erreur d'envoi!</strong>
            <span class="block sm:inline ml-1">{{ sendErrorMessage || "Envoi impossible." }}</span>
            <button @click="sendError = false; sendErrorMessage=''" class="absolute top-0 bottom-0 right-0 px-4 py-3"><span>×</span></button>
       </div>
    </div>

    <!-- Main Content Area -->
    <div class="">

      <!-- STEP 0: SIGNATAIRES -->
      <div v-if="currentStep === 0">
          <!-- Stepper (Current: 1) -->
           <div class="w-full my-8"> <ul class="relative flex flex-col md:flex-row gap-2 my-4 mx-8"> <li class="stepper-item md:shrink md:basis-0 flex-1 group flex gap-x-2 md:block"><div class="min-w-7 min-h-7 flex flex-col items-center md:w-full md:inline-flex md:flex-wrap md:flex-row text-xs align-middle"> <span class="step-circle size-7 flex justify-center items-center shrink-0 bg-[#2563eb] font-medium text-gray-100 rounded-full">1</span><div class="step-line mt-2 w-px h-full md:mt-0 md:ms-2 md:w-full md:h-px md:flex-1 bg-gray-200 group-last:hidden"></div></div> <div class="grow md:grow-0 md:mt-3 pb-5"><span class="block text-sm font-medium text-gray-800">Signataires</span></div> </li> <li class="stepper-item md:shrink md:basis-0 flex-1 group flex gap-x-2 md:block"><div class="min-w-7 min-h-7 flex flex-col items-center md:w-full md:inline-flex md:flex-wrap md:flex-row text-xs align-middle"> <span class="step-circle size-7 flex justify-center items-center shrink-0 bg-gray-100 font-medium text-gray-800 rounded-full">2</span><div class="step-line mt-2 w-px h-full md:mt-0 md:ms-2 md:w-full md:h-px md:flex-1 bg-gray-200 group-last:hidden"></div></div> <div class="grow md:grow-0 md:mt-3 pb-5"><span class="block text-sm font-medium text-gray-800">Positionnement</span></div> </li> <li class="stepper-item md:shrink md:basis-0 flex-1 group flex gap-x-2 md:block"><div class="min-w-7 min-h-7 flex flex-col items-center md:w-full md:inline-flex md:flex-wrap md:flex-row text-xs align-middle"> <span class="step-circle size-7 flex justify-center items-center shrink-0 bg-gray-100 font-medium text-gray-800 rounded-full">3</span><div class="step-line mt-2 w-px h-full md:mt-0 md:ms-2 md:w-full md:h-px md:flex-1 bg-gray-200 group-last:hidden"></div></div> <div class="grow md:grow-0 md:mt-3 pb-5"><span class="block text-sm font-medium text-gray-800">Révision & Envoi</span></div> </li> </ul> </div>

        <div class="flex flex-col justify-center px-4 sm:px-8">
            <h2 class="text-xl sm:text-2xl font-bold mb-2 text-gray-800 text-center">Saisissez les signataires</h2>
            <!-- Add Self Option -->
            <div class="my-4 flex items-center justify-center btn-primary w-3/4  md:w-1/2  p-2 lg:w-1/4  rounded-lg mx-auto">
                <input type="checkbox" id="addSelf" v-model="addSelfAsSigner" @change="toggleSelfSigner" :disabled="isLoadingInitialData || fetchError || !currentUserInfo" class="shrink-0 mt-0.5 border-gray-300 rounded text-blue-600 focus:ring-blue-500 disabled:opacity-50 cursor-pointer disabled:cursor-not-allowed"/>
                <label for="addSelf" class="ms-2 text-sm font-medium text-gray-100 cursor-pointer  " :class="{'text-gray-400 cursor-not-allowed': isLoadingInitialData || fetchError || !currentUserInfo}">Je suis un signataire</label>
                <span v-if="isLoadingUser && !currentUserInfo" class="ms-2 text-xs text-gray-500">(Chargement...)</span>
                <span v-if="isLoadingDocs" class="ms-2 text-xs text-gray-500">(Chargement docs...)</span>
                <span v-if="fetchError && !currentUserInfo" class="ms-2 text-xs text-red-500">(Erreur info)</span>
           </div>
         

          <!-- Loading Indicator -->
          <div v-if="isLoadingInitialData" class="text-center text-gray-500 my-4">Chargement des données initiales...</div>

          <!-- Signer Input Area -->
           <div v-else-if="!fetchError" class="space-y-6">
             <div v-for="(row, index) in signataires" :key="`signer-${index}`" :class="['border rounded-lg p-4 relative bg-white shadow-sm transition-shadow hover:shadow-md', isSelfRow(index) ? 'border-blue-400 ring-1 ring-blue-300 bg-blue-50' : 'border-gray-300']">
              <!-- Remove Button -->
               <button v-if="canRemoveSigner(index)" @click="removeRow(index)" :disabled="isLoading" type="button" class="absolute top-2 right-2 text-red-500 hover:text-red-700 disabled:opacity-40 p-1 rounded-full hover:bg-red-100 focus:outline-none focus:ring-2 focus:ring-red-400 focus:ring-offset-1" aria-label="Supprimer Signataire">
                 <svg class="w-5 h-5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clip-rule="evenodd" /></svg>
               </button>
              <p class="text-lg font-semibold mb-3" :class="isSelfRow(index) ? 'text-blue-800' : 'text-blue-700'">
                 Signataire {{ index + 1 }} <span v-if="isSelfRow(index)" class="text-sm font-normal text-blue-600">(Vous - Non modifiable)</span>
              </p>
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                 <div> <label :for="'prenom-' + index" class="block text-sm font-medium text-gray-700 mb-1">Prénom*</label> <input :id="'prenom-' + index" v-model.trim="row.prenom" type="text" required :disabled="isSelfRow(index)" :class="['py-2 px-3 input-field', isSelfRow(index) ? 'input-disabled' : 'input-enabled']" placeholder="Prénom" /> </div>
                 <div> <label :for="'nom-' + index" class="block text-sm font-medium text-gray-700 mb-1">Nom*</label> <input :id="'nom-' + index" v-model.trim="row.nom" type="text" required :disabled="isSelfRow(index)" :class="['py-2 px-3 input-field', isSelfRow(index) ? 'input-disabled' : 'input-enabled']" placeholder="Nom" /> </div>
              </div>
              <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                 <div> <label :for="'email-' + index" class="block text-sm font-medium text-gray-700 mb-1">Email*</label> <input :id="'email-' + index" v-model.trim="row.email" type="email" required :disabled="isSelfRow(index)" :class="['py-2 px-3 input-field', isSelfRow(index) ? 'input-disabled' : 'input-enabled']" placeholder="exemple@email.com" /> </div>
                 <div> <label :for="'mobile-' + index" class="block text-sm font-medium text-gray-700 mb-1">Mobile* <span class="text-xs text-gray-500">(ex: 98123456)</span></label> <div :class="['input-tel-wrapper', isSelfRow(index) ? 'input-disabled' : 'input-enabled']"> <span class="input-tel-prefix">+216</span> <input :id="'mobile-' + index" v-model.trim="row.mobile" type="tel" required :disabled="isSelfRow(index)" class="input-tel" :class="isSelfRow(index) ? 'input-disabled' : 'input-enabled'" placeholder="XXXXXXXX" pattern="[0-9]{8}" title="Entrez 8 chiffres"/> </div> </div>
              </div>
            </div>
             <!-- Add Signatory Button -->
            <div class="text-center mt-6">
                 <!-- THIS BUTTON ADDS MORE SIGNERS -->
                <button @click="addRow" type="button" :disabled="isLoading || isLoadingInitialData" class="add-signer-btn">
                  <svg class="shrink-0 size-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14"/><path d="M12 5v14"/></svg> Ajouter Signataire
                </button>
             </div>
          </div>
          <!-- Error Message -->
          <div v-else class="text-center text-red-600 my-4">Erreur lors du chargement des données. Impossible de continuer.</div>
        </div>
      </div>

      <!-- STEP 1: POSITION SIGNATURES -->
       <div v-if="currentStep === 1 && !fetchError">
            <!-- Stepper (Current: 2) -->
             <div class="w-full my-8"> <ul class="relative flex flex-col md:flex-row gap-2 my-4 mx-8"> <li class="stepper-item md:shrink md:basis-0 flex-1 group flex gap-x-2 md:block"><div class="min-w-7 min-h-7 flex flex-col items-center md:w-full md:inline-flex md:flex-wrap md:flex-row text-xs align-middle"> <span class="step-circle size-7 flex justify-center items-center shrink-0 bg-[#2563eb] font-medium text-gray-100 rounded-full"><svg class="shrink-0 size-3.5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><polyline points="20 6 9 17 4 12"/></svg></span><div class="step-line mt-2 w-px h-full md:mt-0 md:ms-2 md:w-full md:h-px md:flex-1 bg-[#2563eb] group-last:hidden"></div></div> <div class="grow md:grow-0 md:mt-3 pb-5"><span class="block text-sm font-medium text-gray-800">Signataires</span></div> </li> <li class="stepper-item md:shrink md:basis-0 flex-1 group flex gap-x-2 md:block"><div class="min-w-7 min-h-7 flex flex-col items-center md:w-full md:inline-flex md:flex-wrap md:flex-row text-xs align-middle"> <span class="step-circle size-7 flex justify-center items-center shrink-0 bg-[#2563eb] font-medium text-gray-100 rounded-full">2</span><div class="step-line mt-2 w-px h-full md:mt-0 md:ms-2 md:w-full md:h-px md:flex-1 bg-gray-200 group-last:hidden"></div></div> <div class="grow md:grow-0 md:mt-3 pb-5"><span class="block text-sm font-medium text-gray-800">Positionnement</span></div> </li> <li class="stepper-item md:shrink md:basis-0 flex-1 group flex gap-x-2 md:block"><div class="min-w-7 min-h-7 flex flex-col items-center md:w-full md:inline-flex md:flex-wrap md:flex-row text-xs align-middle"> <span class="step-circle size-7 flex justify-center items-center shrink-0 bg-gray-100 font-medium text-gray-800 rounded-full">3</span><div class="step-line mt-2 w-px h-full md:mt-0 md:ms-2 md:w-full md:h-px md:flex-1 bg-gray-200 group-last:hidden"></div></div> <div class="grow md:grow-0 md:mt-3 pb-5"><span class="block text-sm font-medium text-gray-800">Révision & Envoi</span></div> </li> </ul> </div>
         <div class="flex flex-col justify-center">
             <h2 class="text-xl sm:text-2xl font-bold mb-4 text-gray-800 text-center">Positionnez les signatures</h2>
             <p class="text-md font-medium mb-6 text-gray-500 text-center">Glissez/déposez les blocs de signature sur les documents.</p>
            <div class="block px-4 sm:px-8">
              <pdfview
                :signataires="signataires"
                :documents="localPdfDocuments"
                @signature-positions="handleSignaturePositions"
              />
              <div class="flex items-center justify-end mt-4"> <div class="flex items-center bg-gray-100 border border-gray-300 rounded-lg p-2 shadow-sm"> <label for="confirmation" class="mx-2 text-sm md:text-base cursor-pointer">Je confirme les positions</label> <input type="checkbox" id="confirmation" v-model="confirmation" class="mx-2 shrink-0 mt-0.5 border-gray-400 rounded text-blue-600 focus:ring-blue-500 cursor-pointer" /> </div> </div>
            </div>
          </div>
      </div>

      <!-- STEP 2: REVIEW AND SEND -->
      <div v-if="currentStep === 2 && !fetchError">
            <!-- Stepper for Step 2 -->
             <div class="w-full my-8"> <ul class="relative flex flex-col md:flex-row gap-2 my-4 mx-8"> <li class="stepper-item md:shrink md:basis-0 flex-1 group flex gap-x-2 md:block"><div class="min-w-7 min-h-7 flex flex-col items-center md:w-full md:inline-flex md:flex-wrap md:flex-row text-xs align-middle"> <span class="step-circle size-7 flex justify-center items-center shrink-0 bg-[#2563eb] font-medium text-gray-100 rounded-full"><svg class="shrink-0 size-3.5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><polyline points="20 6 9 17 4 12"/></svg></span><div class="step-line mt-2 w-px h-full md:mt-0 md:ms-2 md:w-full md:h-px md:flex-1 bg-[#2563eb] group-last:hidden"></div></div> <div class="grow md:grow-0 md:mt-3 pb-5"><span class="block text-sm font-medium text-gray-800">Signataires</span></div> </li> <li class="stepper-item md:shrink md:basis-0 flex-1 group flex gap-x-2 md:block"><div class="min-w-7 min-h-7 flex flex-col items-center md:w-full md:inline-flex md:flex-wrap md:flex-row text-xs align-middle"> <span class="step-circle size-7 flex justify-center items-center shrink-0 bg-[#2563eb] font-medium text-gray-100 rounded-full"><svg class="shrink-0 size-3.5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><polyline points="20 6 9 17 4 12"/></svg></span><div class="step-line mt-2 w-px h-full md:mt-0 md:ms-2 md:w-full md:h-px md:flex-1 bg-[#2563eb] group-last:hidden"></div></div> <div class="grow md:grow-0 md:mt-3 pb-5"><span class="block text-sm font-medium text-gray-800">Positionnement</span></div> </li> <li class="stepper-item md:shrink md:basis-0 flex-1 group flex gap-x-2 md:block"><div class="min-w-7 min-h-7 flex flex-col items-center md:w-full md:inline-flex md:flex-wrap md:flex-row text-xs align-middle"> <span class="step-circle size-7 flex justify-center items-center shrink-0 bg-[#2563eb] font-medium text-gray-100 rounded-full">3</span><div class="step-line mt-2 w-px h-full md:mt-0 md:ms-2 md:w-full md:h-px md:flex-1 bg-gray-200 group-last:hidden"></div></div> <div class="grow md:grow-0 md:mt-3 pb-5"><span class="block text-sm font-medium text-gray-800">Révision & Envoi</span></div> </li> </ul> </div>
         <div class="flex flex-col justify-center px-4 sm:px-8">
          <div class="block">
            <div class="mb-8"> <h1 class="text-center text-2xl font-bold text-gray-800">Révision et envoi</h1> <p class="text-md font-medium mt-2 text-gray-500 text-center">Vérifiez les informations avant d'envoyer.</p> </div>
            <div class="flex flex-col justify-center items-center">
              <div class="w-full max-w-4xl space-y-6">
                <!-- Documents Card -->
                <div class="review-card"> <h2 class="review-card-title">Documents</h2> <div class="space-y-3"> <div v-for="doc in localPdfDocuments" :key="doc.docId" class="review-item"> <p class="font-medium text-gray-800 flex-1 truncate" :title="doc.fileName">{{ doc.fileName }}</p> <p v-if="doc.pdfsize > 0" class="text-xs text-gray-500 ml-4 whitespace-nowrap"> ({{ formatBytes(doc.pdfsize) }})</p> </div> <p v-if="localPdfDocuments.length === 0" class="text-gray-500">Aucun document.</p> </div> </div>
                 <!-- Signataires -->
                <div class="review-card"> <h2 class="review-card-title">Signataires</h2> <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"> <div v-for="(signer, index) in signataires" :key="index" class="border rounded-lg p-4 bg-gray-50/80"> <h3 class="font-medium text-gray-800">{{ signer.prenom }} {{ signer.nom }} <span v-if="isSelfRow(index)" class="text-blue-600 text-sm">(Vous)</span></h3> <p class="text-gray-600 text-sm mt-1 break-words">{{ signer.email }}</p> <p class="text-gray-600 text-sm">+216 {{ signer.mobile }}</p> <p class="text-xs text-blue-600 mt-2">Ordre: {{ index + 1 }}</p> </div> <p v-if="signataires.length === 0" class="text-gray-500 md:col-span-2 lg:col-span-3">Aucun signataire.</p> </div> </div>
                <!-- Options -->
                <div class="review-card"> <h2 class="review-card-title">Options</h2> <div class="space-y-4"> <label for="signatureType" class="block text-sm font-medium text-gray-700 mb-1">Type de signature*</label> <select id="signatureType" v-model="signaturetype" required class="py-3 px-4 pe-9 block w-full border border-gray-300 rounded-lg text-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 bg-white"> <option value="" disabled>Choisir...</option> <option value="Simple">Simple</option> <option value="Digigo">DigiGo</option> </select> </div> </div>
                <!-- Send Button -->
                <div class="text-center mt-6"> <button @click="goToSuiviDocument" type="button" :disabled="!isReadyToSend" class="btn-primary py-3 px-6 w-full md:w-auto"> <span v-if="!isLoading">Envoyer la demande</span> <span v-else class="flex items-center"><svg class="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"/><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"/></svg>Envoi...</span> </button> </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Navigation Buttons (Common) -->
    <div class="flex flex-col sm:flex-row justify-between mx-8 my-4 gap-4 mt-8">
      <button type="button" class="btn-secondary py-3 px-4" @click="prevStep" :disabled="isprevStepDisabled">
        <svg class="shrink-0 size-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 12H5"/><path d="m12 19-7-7 7-7"/></svg>
        Précédent
      </button>
      <!-- Hide "Next" on the final step -->
      <button v-if="currentStep < 2" type="button" class="btn-primary py-3 px-4" @click="nextStep" :disabled="isNextStepDisabled">
        Suivant
        <svg class="shrink-0 size-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
      </button>
    </div>
  </div>
</template>

<script>

  // src/pages/demande_signature.vue -> SCRIPT section

import pdfview from "../components/pdfview.vue";
import { useRouter, useRoute } from "vue-router";
import instance from "../util/axios.js";

export default {
  name: "DemandeSignature",
  components: {
    pdfview,
  },
  data() {
    return {
      // Core State
      transactionIdFromUrl: null,
      currentStep: 0,
      localPdfDocuments: [],
      signataires: [{ prenom: "", nom: "", email: "", mobile: "" }],
      signatures: {},
      signaturetype: "", // << CHECK IF THIS IS SELECTED ON STEP 2
      confirmation: false, // << CHECK IF THIS IS TRUE ON STEP 2

      // UI State
      isLoading: false,
      isLoadingUser: false,
      isLoadingDocs: false,
      addSelfAsSigner: false,
      currentUserInfo: null,

      // Error State
      fetchError: false,
      fetchErrorMessage: "",
      sendError: false,
      sendErrorMessage: "",
    };
  },
  computed: {
    isLoadingInitialData() { return this.isLoadingUser || this.isLoadingDocs; },
    isprevStepDisabled() { return this.currentStep === 0 || this.isLoading || this.isLoadingInitialData || this.fetchError; },
    isNextStepDisabled() {
      const step = this.currentStep;
      const loading = this.isLoading || this.isLoadingInitialData || this.fetchError;
      let stepValid = true;

      if(loading) stepValid = false;
      else if (step === 0) stepValid = this.isSignatairesValid;
      else if (step === 1) stepValid = (this.localPdfDocuments.length > 0 && Object.keys(this.signatures).length > 0 && this.confirmation);

      const isDisabled = !stepValid || loading || step >= 2;
      // console.log(`[Debug] isNextStepDisabled Check -> ${isDisabled} : Step=${step}, Loading/Err=${loading}, StepValid=${stepValid}`);
      return isDisabled;
    },
     isSignatairesValid() {
       if (!this.signataires || this.signataires.length === 0) { console.log("[V] Fail: No signers"); return false; }
       return this.signataires.every((s, i) => {
            const prenom = s.prenom?.trim(); const nom = s.nom?.trim(); const email = s.email?.trim(); const mobile = s.mobile?.trim();
            const valid = !!prenom && !!nom && !!email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) && !!mobile && /^[0-9]{8}$/.test(mobile);
            // if (!valid) console.log(`[V] Fail: Signer ${i+1} invalid`, {data: s, checks: { prenom: !!prenom, nom: !!nom, email: !!email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email), mobile: !!mobile && /^[0-9]{8}$/.test(mobile) }});
            return valid;
       });
    },
    isReadyToSend() { // Enhanced Logging
        console.log(`[Debug] === Evaluating isReadyToSend (Current Step: ${this.currentStep}) ===`);
        const conditions = {
           noFetchErr: !this.fetchError,
           isStep2: this.currentStep === 2,
           sigTypeSelected: !!this.signaturetype, // Check if a type is chosen
           docsLoaded: this.localPdfDocuments?.length > 0,
           signersExist: this.signataires?.length > 0,
           signersValid: this.isSignatairesValid, // Re-check validation
           signaturesPlaced: Object.keys(this.signatures).length > 0, // Check if positions object not empty
           positionConfirmed: this.confirmation, // Check confirmation checkbox state
           notLoading: !this.isLoading && !this.isLoadingInitialData
        };
        // Log each condition's value
        console.log(`  [Check] No Fetch Error?      ${conditions.noFetchErr} (fetchError: ${this.fetchError})`);
        console.log(`  [Check] Is Step 2?           ${conditions.isStep2} (currentStep: ${this.currentStep})`);
        console.log(`  [Check] Sig Type Selected?   ${conditions.sigTypeSelected} (signaturetype: "${this.signaturetype}")`);
        console.log(`  [Check] Docs Loaded?         ${conditions.docsLoaded} (count: ${this.localPdfDocuments?.length})`);
        console.log(`  [Check] Signers Exist?       ${conditions.signersExist} (count: ${this.signataires?.length})`);
        console.log(`  [Check] Signers Valid?       ${conditions.signersValid}`);
        console.log(`  [Check] Signatures Placed?   ${conditions.signaturesPlaced} (count: ${Object.keys(this.signatures).length})`);
        console.log(`  [Check] Position Confirmed?  ${conditions.positionConfirmed} (confirmation: ${this.confirmation})`);
        console.log(`  [Check] Not Loading?         ${conditions.notLoading} (isLoading: ${this.isLoading}, isLoadingInitial: ${this.isLoadingInitialData})`);

        const allMet = Object.values(conditions).every(Boolean);
        console.log(`[Debug] === isReadyToSend FINAL RESULT: ${allMet} ===`);
        return allMet;
    }
  },
  methods: {
     clearFetchError() { this.fetchError = false; this.fetchErrorMessage = ''; },
    // Step Navigation
    nextStep() { if (this.currentStep < 2 && !this.isNextStepDisabled) { this.currentStep++; /* REMOVED confirmation reset */ } },
    prevStep() { if (this.currentStep > 0 && !this.isprevStepDisabled) { this.currentStep--; if (this.currentStep !== 1) this.confirmation = false; } }, // Keep reset when going back
    // Signer Management
    addRow() { if (!this.isLoadingInitialData && !this.isLoading) { this.signataires.push({ prenom: "", nom: "", email: "", mobile: "" }); } },
     removeRow(index) { if (this.isSelfRow(index) && this.signataires.length === 1) return; if (!this.isSelfRow(index) || this.signataires.length > 1 ) { if (!this.isLoading && !this.isLoadingInitialData) { const wasSelf = this.isSelfRow(index); this.signataires.splice(index, 1); if (this.signataires.length === 0) this.addRow(); if (wasSelf) this.addSelfAsSigner = false; } } },
     canRemoveSigner(index) { return !(this.isSelfRow(index) && this.signataires.length === 1); },
     isSelfRow(index){ return index === 0 && this.addSelfAsSigner; },
     async fetchUserInfo() { /* ... same as before ... */ this.isLoadingUser = true; try { const r=await instance.get("/api/User"); this.currentUserInfo=r.data; if (this.addSelfAsSigner) this.populateSelfSigner(); } catch (e) { console.error("Err User:", e); this.fetchError=true; this.fetchErrorMessage="Err infos user."; this.currentUserInfo=null; if(this.addSelfAsSigner)this.addSelfAsSigner=false; } finally { this.isLoadingUser=false; } },
     populateSelfSigner() { /* ... same as before ... */ if (!this.currentUserInfo) { this.addSelfAsSigner = false; return; } if (this.signataires.length === 0) this.addRow(); let mobile = this.currentUserInfo.phoneNumber || ""; console.log(`[Debug] Raw phoneNumber: "${mobile}"`); mobile = mobile.replace(/[^0-9]/g, ''); console.log(` -> Cleaned: "${mobile}"`); if (mobile.startsWith('216') && mobile.length > 3) { mobile = mobile.substring(3); console.log(` -> Prefix removed: "${mobile}"`); } mobile = /^[0-9]{8}$/.test(mobile) ? mobile : ""; console.log(` -> Final mobile model: "${mobile}"`); this.signataires[0] = { prenom: this.currentUserInfo.firstName||"", nom: this.currentUserInfo.lastName||"", email: this.currentUserInfo.email||"", mobile: mobile }; },
     clearSelfSigner() { /* ... same as before ... */ if (this.signataires.length > 0) { this.signataires[0] = { prenom: "", nom: "", email: "", mobile: "" }; } else { this.addRow(); } },
     toggleSelfSigner() { /* ... same as before ... */ if (this.addSelfAsSigner) { if (this.currentUserInfo) this.populateSelfSigner(); else if (!this.isLoadingUser && !this.fetchError) this.fetchUserInfo(); } else { this.clearSelfSigner(); } },
    // Document Fetching
    async getpdfs() { /* ... same as before ... */ if (!this.transactionIdFromUrl) return; this.isLoadingDocs = true; try { const r=await instance.get(`/api/Transaction/getpdfs/${this.transactionIdFromUrl}`); console.log("[API Resp]/getpdfs:", r.data); if (r.data && Array.isArray(r.data)) { this.localPdfDocuments = r.data.map(d=>({docId: d.pdfId||d.PDFId, docBase64: d.base64Data||d.Base64Data, fileName: d.name||d.Name||`Doc_${d.pdfId||d.PDFId}.pdf`, pdfsize: d.taille||d.Taille||0})); if(this.localPdfDocuments.length===0 && r.data.length > 0){console.warn("PDF map empty");this.fetchError=true;this.fetchErrorMessage="Err format docs.";}else if(this.localPdfDocuments.length>0){console.log(`Loaded ${this.localPdfDocuments.length} docs OK.`)}else{console.warn("API empty array docs.")}}else{console.error("Invalid API response /getpdfs");this.localPdfDocuments=[];this.fetchError=true;this.fetchErrorMessage="Réponse API invalide (docs).";}} catch (e){console.error("[API Error] GET /getpdfs:", e);this.fetchError=true;this.fetchErrorMessage="Err chargement docs (API).";this.localPdfDocuments=[];} finally {this.isLoadingDocs=false;}},
    // Positioning and Sending
    handleSignaturePositions(positions) { this.signatures = positions; console.log("[Debug] Sig positions received:", JSON.stringify(positions)); },
    async goToSuiviDocument() { /* ... same as before, includes console logs ... */ console.log("[Action] Send Clicked. Ready?", this.isReadyToSend); if (!this.isReadyToSend) return; this.isLoading=true; this.sendError=false; this.sendErrorMessage=""; try { const sigConf=[]; this.signataires.forEach(si => { const ph=si.mobile?`+216${si.mobile}`:""; const sd={signer:{firstName:si.prenom,lastName:si.nom,email:si.email,phoneNumber:ph},sigType:this.signaturetype,sigMode:"ByEmail",docsConfigs:[],receiveDocument:true,redirectionUrl:{succesUrl:window.location.origin+"/home?status=success",failedUrl:window.location.origin+"/home?status=failed"}}; for(const[docId, signersOnDoc] of Object.entries(this.signatures)){ if(this.localPdfDocuments.some(ld=>ld.docId===docId)){ const pos=signersOnDoc.filter(sp=>sp.email===si.email); pos.forEach(p=>{console.log(`[Payload] Adding pos for ${si.email} on ${docId}:`,{p:p.page,x:p.pdfX,y:p.pdfY});sd.docsConfigs.push({page:p.page,xAxis:p.pdfX,yAxis:p.pdfY,neoDocId:docId})})}} if(sd.docsConfigs.length>0)sigConf.push(sd); else console.warn(`Signer ${si.email} skipped.`);}); if(sigConf.length===0){this.sendError=true;this.sendErrorMessage="Aucun signataire avec positions.";this.isLoading=false;return;} console.log("[API] POST /lunch payload:",JSON.stringify(sigConf,null,2)); await instance.post(`/api/Transaction/${this.transactionIdFromUrl}/lunch`,{sigConf,observers:[],lang:"fr",parallelSignatures:true,message:"Veuillez signer ce document",callbackUrl:""}); console.log("-> /lunch OK"); this.router.push("/home?status=sent"); } catch(e){console.error("[API Error] POST /lunch:",e);this.sendError=true;this.sendErrorMessage=e.response?.data?.message||"Erreur envoi.";} finally {this.isLoading=false;} },
    goToUpload() { this.router.push({ name: 'ChargePdfs' }); },
    updateStepperUI() { /* Visual handled by v-if */ },
    formatBytes(bytes, decimals = 1) { if (!+bytes) return '0 Octets'; const k=1024; const dm=decimals<0?0:decimals; const sizes=['Octets','Ko','Mo','Go','To']; const i=Math.floor(Math.log(bytes)/Math.log(k)); return `${parseFloat((bytes/Math.pow(k,i)).toFixed(dm))} ${sizes[i]}` }
  },
  created() {
    console.log("[LifeCycle] Component CREATED.");
    this.transactionIdFromUrl = this.$route.params.transID;
    if (!this.transactionIdFromUrl) { this.fetchError = true; this.fetchErrorMessage = "ID transaction manquant!"; console.error(this.fetchErrorMessage); return; }
     console.log(`[Init] Transaction ID: ${this.transactionIdFromUrl}`);
     Promise.allSettled([ this.getpdfs(), this.fetchUserInfo() ])
        .then(() => { console.log("[Init] Initial fetches settled."); })
        .catch(err => { console.error("[Init] Error during fetch:", err); });
     this.currentStep = 0;
  },
  setup() { // Only use setup for things needed across Composition/Options API like router
     const router = useRouter();
     // const route = useRoute(); // Not needed if using this.$route in created()
     return { router };
   }
};
</script>

<style scoped>
/* ... styles from previous answer ... */
.input-field{display:block;width:100%;border-radius:0.5rem;font-size:.875rem;border-width:1px;padding-left:.75rem;padding-right:.75rem;padding-top:.5rem;padding-bottom:.5rem}.input-field:focus{--tw-ring-offset-shadow:var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow:var(--tw-ring-inset) 0 0 0 calc(1px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow,0 0 #0000);border-color:#3b82f6;--tw-ring-opacity:1;--tw-ring-color:rgb(59 130 246 / var(--tw-ring-opacity))}input:disabled,.input-disabled{opacity:.7}.input-enabled{background-color:#fff;border-color:#d1d5db}.input-disabled{cursor:not-allowed;background-color:#f3f4f6;border-color:#e5e7eb}.input-tel-wrapper{display:flex;align-items:center;overflow:hidden;border-radius:0.5rem;border-width:1px}.input-tel-wrapper:focus-within{--tw-ring-offset-shadow:var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow:var(--tw-ring-inset) 0 0 0 calc(1px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow,0 0 #0000);border-color:#3b82f6;--tw-ring-opacity:1;--tw-ring-color:rgb(59 130 246 / var(--tw-ring-opacity))}.input-tel-prefix{display:flex;height:100%;align-items:center;border-right-width:1px;--tw-bg-opacity:1;background-color:rgb(249 250 251 / var(--tw-bg-opacity));padding-left:.75rem;padding-right:.25rem;--tw-text-opacity:1;color:rgb(107 114 128 / var(--tw-text-opacity));border-color:#d1d5db}.input-tel{display:block;width:100%;border-width:0px;padding-left:.75rem;padding-right:.75rem;padding-top:.5rem;padding-bottom:.5rem;font-size:.875rem}.input-tel:focus{outline:2px solid transparent;outline-offset:2px;--tw-ring-shadow:0 0 #0000}.input-tel:disabled{opacity:.7}.input-tel.input-enabled{background-color:#fff}.input-tel.input-disabled{cursor:not-allowed;background-color:#f3f4f6}.add-signer-btn{display:inline-flex;align-items:center;gap:.25rem;border-radius:9999px;border-width:1px;border-style:dashed;background-color:#fff;padding-left:1rem;padding-right:1rem;padding-top:.375rem;padding-bottom:.375rem;font-size:.875rem;font-weight:500;--tw-text-opacity:1;color:rgb(31 41 55 / var(--tw-text-opacity));border-color:#9ca3af}.add-signer-btn:disabled{opacity:.5}.add-signer-btn:hover:not(:disabled){--tw-bg-opacity:1;background-color:rgb(243 244 246 / var(--tw-bg-opacity))}.add-signer-btn:focus{outline:2px solid transparent;outline-offset:2px;--tw-ring-offset-shadow:var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow:var(--tw-ring-inset) 0 0 0 calc(2px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow,0 0 #0000);--tw-ring-opacity:1;--tw-ring-color:rgb(59 130 246 / var(--tw-ring-opacity))}.review-card{border-radius:0.5rem;--tw-bg-opacity:1;background-color:rgb(255 255 255 / var(--tw-bg-opacity));padding:1.5rem;--tw-shadow:0 4px 6px -1px rgba(0,0,0,.1),0 2px 4px -2px rgba(0,0,0,.1);--tw-shadow-colored:0 4px 6px -1px var(--tw-shadow-color),0 2px 4px -2px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow,0 0 #0000),var(--tw-ring-shadow,0 0 #0000),var(--tw-shadow);border-width:1px;border-color:#e5e7eb}.review-card-title{margin-bottom:1rem;font-size:1.25rem;font-weight:600;--tw-text-opacity:1;color:rgb(55 65 81 / var(--tw-text-opacity))}.review-item{display:flex;align-items:baseline;justify-content:space-between;border-bottom-width:1px;padding-bottom:.75rem}.review-item:last-child{border-bottom-width:0px}.btn-primary{transition-property:all;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s;display:inline-flex;align-items:center;justify-content:center;gap:.5rem;border-radius:0.5rem;border-width:1px;--tw-border-opacity:1;border-color:transparent;--tw-bg-opacity:1;background-color:rgb(37 99 235 / var(--tw-bg-opacity));font-size:.875rem;font-weight:500;--tw-text-opacity:1;color:rgb(255 255 255 / var(--tw-text-opacity))}.btn-primary:disabled{opacity:.5}.btn-primary:disabled{cursor:not-allowed}.btn-primary:hover:not(:disabled){--tw-bg-opacity:1;background-color:rgb(29 78 216 / var(--tw-bg-opacity))}.btn-primary:focus{outline:2px solid transparent;outline-offset:2px;--tw-bg-opacity:1;background-color:rgb(29 78 216 / var(--tw-bg-opacity))}.btn-secondary{transition-property:all;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s;display:inline-flex;align-items:center;justify-content:center;gap:.5rem;border-radius:0.5rem;border-width:1px;--tw-border-opacity:1;border-color:#e5e7eb;--tw-bg-opacity:1;background-color:rgb(255 255 255 / var(--tw-bg-opacity));font-size:.875rem;font-weight:500;--tw-text-opacity:1;color:rgb(31 41 55 / var(--tw-text-opacity));--tw-shadow:0 1px 2px 0 rgba(0,0,0,.05);--tw-shadow-colored:0 1px 2px 0 var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow,0 0 #0000),var(--tw-ring-shadow,0 0 #0000),var(--tw-shadow)}.btn-secondary:disabled{opacity:.5}.btn-secondary:disabled{cursor:not-allowed}.btn-secondary:hover:not(:disabled){--tw-bg-opacity:1;background-color:rgb(243 244 246 / var(--tw-bg-opacity))}.btn-secondary:focus{outline:2px solid transparent;outline-offset:2px;--tw-bg-opacity:1;background-color:rgb(243 244 246 / var(--tw-bg-opacity))}
</style>