<template>
  <div class="">
    <div class="">
      <div v-if="currentStep === 0">
        <!-- STEP 0 Content: Signataires -->
        <div class="w-full my-8">
          <ul class="relative flex flex-col md:flex-row gap-2 my-4 mx-8">
            <li class="stepper-item md:shrink md:basis-0 flex-1 group flex gap-x-2 md:block">
              <div class="min-w-7 min-h-7 flex flex-col items-center md:w-full md:inline-flex md:flex-wrap md:flex-row text-xs align-middle">
                <span class="step-circle size-7 flex justify-center items-center shrink-0 bg-[#2563eb] font-medium text-gray-100 rounded-full">1</span>
                <div class="step-line mt-2 w-px h-full md:mt-0 md:ms-2 md:w-full md:h-px md:flex-1 bg-gray-200 group-last:hidden"></div>
              </div>
              <div class="grow md:grow-0 md:mt-3 pb-5"><span class="block text-sm font-medium text-gray-800">Signataires</span></div>
            </li>
            <li class="stepper-item md:shrink md:basis-0 flex-1 group flex gap-x-2 md:block">
              <div class="min-w-7 min-h-7 flex flex-col items-center md:w-full md:inline-flex md:flex-wrap md:flex-row text-xs align-middle">
                <span class="step-circle size-7 flex justify-center items-center shrink-0 bg-gray-100 font-medium text-gray-800 rounded-full">2</span>
                <div class="step-line mt-2 w-px h-full md:mt-0 md:ms-2 md:w-full md:h-px md:flex-1 bg-gray-200 group-last:hidden"></div>
              </div>
              <div class="grow md:grow-0 md:mt-3 pb-5"><span class="block text-sm font-medium text-gray-800">Positionnement</span></div>
            </li>
            <li class="stepper-item md:shrink md:basis-0 flex-1 group flex gap-x-2 md:block">
              <div class="min-w-7 min-h-7 flex flex-col items-center md:w-full md:inline-flex md:flex-wrap md:flex-row text-xs align-middle">
                <span class="step-circle size-7 flex justify-center items-center shrink-0 bg-gray-100 font-medium text-gray-800 rounded-full">3</span>
                <div class="step-line mt-2 w-px h-full md:mt-0 md:ms-2 md:w-full md:h-px md:flex-1 bg-gray-200 group-last:hidden"></div>
              </div>
              <div class="grow md:grow-0 md:mt-3 pb-5"><span class="block text-sm font-medium text-gray-800">Révision & Envoi</span></div>
            </li>
          </ul>
        </div>

        <div class="flex flex-col justify-center px-4 sm:px-8">
          <h2 class="text-xl sm:text-2xl font-bold mb-2 text-gray-800 text-center">Saisissez les signataires</h2>
          
          <div class="flex flex-col items-center md:flex-row md:justify-center md:gap-x-6 w-full my-4">
            <div class="flex items-center justify-center btn-primary w-full max-w-xs sm:max-w-sm md:w-1/4 p-2 rounded-lg mb-3 md:mb-0">
              <input type="checkbox" id="addSelf" v-model="addSelfAsSigner" @change="toggleSelfSigner" :disabled="(fetchError && !currentUserInfo && !isLoadingUser) || isLoadingUser" class="shrink-0 mt-0.5 border-gray-300 rounded text-blue-600 focus:ring-blue-500 disabled:opacity-50 cursor-pointer disabled:cursor-not-allowed" />
              <label for="addSelf" class="ms-2 text-sm font-medium text-gray-100 cursor-pointer whitespace-nowrap" :class="{'text-gray-400 cursor-not-allowed': (fetchError && !currentUserInfo && !isLoadingUser) || isLoadingUser }">Je suis un signataire</label>
              <span v-if="isLoadingUser && !currentUserInfo" class="ms-2 text-xs text-gray-500">(Chargement...)</span>
              <span v-if="isLoadingDocs" class="ms-2">
                <svg class="animate-spin h-3 w-3 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                  <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
              </span>
              <span v-if="fetchError && !currentUserInfo && !isLoadingUser" class="ms-2 text-xs text-red-500">(Erreur info)</span>
            </div>

            <div class="flex items-center justify-center btn-primary w-full max-w-xs sm:max-w-sm md:w-1/4 p-2 rounded-lg">
              <input type="checkbox" id="parallelSign" v-model="parallelSign" :disabled="(fetchError && localPdfDocuments.length === 0) || isLoadingInitialData" class="shrink-0 mt-0.5 border-gray-300 rounded text-blue-600 focus:ring-blue-500 disabled:opacity-50 cursor-pointer disabled:cursor-not-allowed" />
              <label for="parallelSign" class="ms-2 text-sm font-medium text-gray-100 cursor-pointer whitespace-nowrap">Signature Parallèle</label>
            </div>
          </div>

          <div class="my-6 w-full max-w-xs sm:max-w-sm md:max-w-md lg:max-w-lg px-2 mx-auto">
            <label for="transactionSignatureType" class="block text-sm font-medium text-gray-700 mb-1">Type de signature pour la Demande*</label>
            <select id="transactionSignatureType" v-model="transactionSignatureType" required 
                    class="py-2 px-3 block w-full border-gray-300 rounded-lg text-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 bg-white shadow-sm input-field input-enabled"
                    :disabled="(fetchError && localPdfDocuments.length === 0) || isLoadingInitialData">
              <option value="" disabled>Choisir un type de signature...</option>
              <option value="Simple">Simple</option>
              <option value="Digigo">DigiGo</option>
            </select>
          </div>

          <div class="space-y-6 mt-4">
            <div v-for="(row, index) in signataires" :key="`signer-${index}`" :class="['border rounded-lg p-4 relative bg-white shadow-sm transition-shadow hover:shadow-md', isSelfRow(index) ? 'border-blue-400 ring-1 ring-blue-300 bg-blue-50' : 'border-gray-300']">
              <button v-if="canRemoveSigner(index)" @click="removeRow(index)" :disabled="isLoading || isLoadingInitialData" type="button" class="absolute top-2 right-2 text-red-500 hover:text-red-700 disabled:opacity-40 p-1 rounded-full hover:bg-red-100 focus:outline-none focus:ring-2 focus:ring-red-400 focus:ring-offset-1" aria-label="Supprimer Signataire">
                <svg class="w-5 h-5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clip-rule="evenodd" /></svg>
              </button>
              <p class="text-lg font-semibold mb-3" :class="isSelfRow(index) ? 'text-blue-800' : 'text-blue-700'">
                Signataire {{ index + 1 }} <span v-if="isSelfRow(index)" class="text-sm font-normal text-blue-600">(Vous)</span>
              </p>
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div> <label :for="'prenom-' + index" class="block text-sm font-medium text-gray-700 mb-1">Prénom*</label> <input :id="'prenom-' + index" v-model.trim="row.prenom" type="text" required :disabled="isSelfRow(index) || isLoadingInitialData" :class="['py-2 px-3 input-field', isSelfRow(index) ? 'input-disabled' : 'input-enabled']" placeholder="Prénom" /> </div>
                <div> <label :for="'nom-' + index" class="block text-sm font-medium text-gray-700 mb-1">Nom*</label> <input :id="'nom-' + index" v-model.trim="row.nom" type="text" required :disabled="isSelfRow(index) || isLoadingInitialData" :class="['py-2 px-3 input-field', isSelfRow(index) ? 'input-disabled' : 'input-enabled']" placeholder="Nom" /> </div>
              </div>
              <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                <div> <label :for="'email-' + index" class="block text-sm font-medium text-gray-700 mb-1">Email*</label> <input :id="'email-' + index" v-model.trim="row.email" type="email" required :disabled="isSelfRow(index) || isLoadingInitialData" :class="['py-2 px-3 input-field', isSelfRow(index) ? 'input-disabled' : 'input-enabled']" placeholder="exemple@email.com" /> </div>
                <div> <label :for="'mobile-' + index" class="block text-sm font-medium text-gray-700 mb-1">Mobile* </label> <div :class="['input-tel-wrapper', (isSelfRow(index) || isLoadingInitialData) ? 'input-disabled' : 'input-enabled']"> <span class="input-tel-prefix">+216</span> <input :id="'mobile-' + index" v-model.trim="row.mobile" type="tel" required :disabled="isSelfRow(index) || isLoadingInitialData" class="input-tel" :class="isSelfRow(index) ? 'input-disabled' : 'input-enabled'" placeholder="XXXXXXXX" pattern="[0-9]{8}" title="Entrez 8 chiffres" /> </div>
                </div>
              </div>
            </div>
            <div class="text-center mt-6">
              <button @click="addRow" type="button" :disabled="isLoading || isLoadingInitialData" class="add-signer-btn">
                <svg class="shrink-0 size-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14" /><path d="M12 5v14" /></svg> Ajouter Signataire
              </button>
            </div>
          </div>
        </div>
      </div>

      <div v-if="currentStep === 1 && !fetchError && localPdfDocuments.length > 0">
         <!-- STEP 1 Content: Positionnement -->
        <div class="w-full my-8">
          <ul class="relative flex flex-col md:flex-row gap-2 my-4 mx-8">
            <li class="stepper-item md:shrink md:basis-0 flex-1 group flex gap-x-2 md:block">
              <div class="min-w-7 min-h-7 flex flex-col items-center md:w-full md:inline-flex md:flex-wrap md:flex-row text-xs align-middle"> <span class="step-circle size-7 flex justify-center items-center shrink-0 bg-[#2563eb] font-medium text-gray-100 rounded-full"><svg class="shrink-0 size-3.5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><polyline points="20 6 9 17 4 12" /></svg></span>
                <div class="step-line mt-2 w-px h-full md:mt-0 md:ms-2 md:w-full md:h-px md:flex-1 bg-[#2563eb] group-last:hidden"></div>
              </div>
              <div class="grow md:grow-0 md:mt-3 pb-5"><span class="block text-sm font-medium text-gray-800">Signataires</span></div>
            </li>
            <li class="stepper-item md:shrink md:basis-0 flex-1 group flex gap-x-2 md:block">
              <div class="min-w-7 min-h-7 flex flex-col items-center md:w-full md:inline-flex md:flex-wrap md:flex-row text-xs align-middle"> <span class="step-circle size-7 flex justify-center items-center shrink-0 bg-[#2563eb] font-medium text-gray-100 rounded-full">2</span>
                <div class="step-line mt-2 w-px h-full md:mt-0 md:ms-2 md:w-full md:h-px md:flex-1 bg-gray-200 group-last:hidden"></div>
              </div>
              <div class="grow md:grow-0 md:mt-3 pb-5"><span class="block text-sm font-medium text-gray-800">Positionnement</span></div>
            </li>
            <li class="stepper-item md:shrink md:basis-0 flex-1 group flex gap-x-2 md:block">
              <div class="min-w-7 min-h-7 flex flex-col items-center md:w-full md:inline-flex md:flex-wrap md:flex-row text-xs align-middle"> <span class="step-circle size-7 flex justify-center items-center shrink-0 bg-gray-100 font-medium text-gray-800 rounded-full">3</span>
                <div class="step-line mt-2 w-px h-full md:mt-0 md:ms-2 md:w-full md:h-px md:flex-1 bg-gray-200 group-last:hidden"></div>
              </div>
              <div class="grow md:grow-0 md:mt-3 pb-5"><span class="block text-sm font-medium text-gray-800">Révision & Envoi</span></div>
            </li>
          </ul>
        </div>
        <div class="flex flex-col justify-center">
          <h2 class="text-xl sm:text-2xl font-bold mb-4 text-gray-800 text-center">Positionnez les signatures & paraphes</h2>
          <p class="text-md font-medium mb-6 text-gray-500 text-center">Glissez/déposez les blocs sur les documents.</p>
          <div class="block px-2 sm:px-4 md:px-0"> <!-- Adjusted padding for smaller screens, no padding on larger for pdfview -->
            <pdfview
              :signataires="signataires"
              :documents="localPdfDocuments"
              @item-positions="handleItemPositions"
              @error-occurred="logPdfViewError"
              @all-documents-viewed="handleAllDocumentsViewedFromPdfView"
            />
            <div class="flex items-center justify-end mt-4 px-2 sm:px-4 md:px-8">
              <div class="flex items-center bg-gray-100 border border-gray-300 rounded-lg p-2 shadow-sm">
                 <input type="checkbox" id="confirmation" v-model="confirmation" class="mx-2 shrink-0 mt-0.5 border-gray-400 rounded text-blue-600 focus:ring-blue-500 cursor-pointer" />
                 <label for="confirmation" class="mr-2 text-sm md:text-base cursor-pointer text-gray-700">Je confirme les positions des éléments</label>
                </div>
            </div>
          </div>
        </div>
      </div>

       <div v-if="currentStep === 1 && (fetchError || localPdfDocuments.length === 0)" class="mt-6 p-4 bg-yellow-50 text-yellow-700 border border-yellow-200 rounded-md shadow-sm text-center">
            <p class="font-semibold">Impossible d'afficher l'étape de positionnement.</p>
            <p>{{ fetchError ? fetchErrorMessage : "Aucun document n'est chargé." }}</p>
            <p v-if="!fetchError && localPdfDocuments.length === 0">Veuillez vérifier l'étape précédente ou contacter le support si le problème persiste.</p>
        </div>


      <div v-if="currentStep === 2 && !fetchError && localPdfDocuments.length > 0">
        <!-- STEP 2 Content: Révision -->
        <div class="w-full my-8">
          <ul class="relative flex flex-col md:flex-row gap-2 my-4 mx-8">
            <li class="stepper-item md:shrink md:basis-0 flex-1 group flex gap-x-2 md:block">
              <div class="min-w-7 min-h-7 flex flex-col items-center md:w-full md:inline-flex md:flex-wrap md:flex-row text-xs align-middle"> <span class="step-circle size-7 flex justify-center items-center shrink-0 bg-[#2563eb] font-medium text-gray-100 rounded-full"><svg class="shrink-0 size-3.5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><polyline points="20 6 9 17 4 12" /></svg></span>
                <div class="step-line mt-2 w-px h-full md:mt-0 md:ms-2 md:w-full md:h-px md:flex-1 bg-[#2563eb] group-last:hidden"></div>
              </div>
              <div class="grow md:grow-0 md:mt-3 pb-5"><span class="block text-sm font-medium text-gray-800">Signataires</span></div>
            </li>
            <li class="stepper-item md:shrink md:basis-0 flex-1 group flex gap-x-2 md:block">
              <div class="min-w-7 min-h-7 flex flex-col items-center md:w-full md:inline-flex md:flex-wrap md:flex-row text-xs align-middle"> <span class="step-circle size-7 flex justify-center items-center shrink-0 bg-[#2563eb] font-medium text-gray-100 rounded-full"><svg class="shrink-0 size-3.5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><polyline points="20 6 9 17 4 12" /></svg></span>
                <div class="step-line mt-2 w-px h-full md:mt-0 md:ms-2 md:w-full md:h-px md:flex-1 bg-[#2563eb] group-last:hidden"></div>
              </div>
              <div class="grow md:grow-0 md:mt-3 pb-5"><span class="block text-sm font-medium text-gray-800">Positionnement</span></div>
            </li>
            <li class="stepper-item md:shrink md:basis-0 flex-1 group flex gap-x-2 md:block">
              <div class="min-w-7 min-h-7 flex flex-col items-center md:w-full md:inline-flex md:flex-wrap md:flex-row text-xs align-middle"> <span class="step-circle size-7 flex justify-center items-center shrink-0 bg-[#2563eb] font-medium text-gray-100 rounded-full">3</span>
                <div class="step-line mt-2 w-px h-full md:mt-0 md:ms-2 md:w-full md:h-px md:flex-1 bg-gray-200 group-last:hidden"></div>
              </div>
              <div class="grow md:grow-0 md:mt-3 pb-5"><span class="block text-sm font-medium text-gray-800">Révision & Envoi</span></div>
            </li>
          </ul>
        </div>
        <div class="flex flex-col justify-center px-4 sm:px-8">
          <div class="block">
            <div class="mb-8">
              <h1 class="text-center text-2xl font-bold text-gray-800">Révision et envoi</h1>
              <p class="text-md font-medium mt-2 text-gray-500 text-center">Vérifiez les informations avant d'envoyer la demande de signature.</p>
            </div>
            <div class="flex flex-col justify-center items-center">
              <div class="w-full max-w-4xl space-y-6">

                <div class="review-card">
                  <h2 class="review-card-title">Documents à signer</h2>
                  <div class="space-y-3">
                    <div v-for="doc in localPdfDocuments" :key="doc.docId" class="review-item">
                      <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-gray-500 mr-3 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                        <path stroke-linecap="round" stroke-linejoin="round" d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                      </svg>
                      <p class="font-medium text-gray-800 flex-1 truncate" :title="doc.fileName">{{ doc.fileName }}</p>
                      <p v-if="doc.pdfsize > 0" class="text-xs text-gray-500 ml-4 whitespace-nowrap"> ({{ formatBytes(doc.pdfsize) }})</p>
                    </div>
                    <p v-if="localPdfDocuments.length === 0" class="text-gray-500 italic">Aucun document n'a été chargé.</p>
                  </div>
                </div>

                <div class="review-card">
                  <h2 class="review-card-title">Configuration des Signataires</h2>
                   <p v-if="transactionSignatureType" class="mb-3 text-sm text-gray-600">
                    Type de signature pour cette demande: <span class="font-semibold" :class="transactionSignatureType === 'Digigo' ? 'text-green-700' : 'text-indigo-700'">{{ transactionSignatureType }}</span>
                  </p>
                  <div class="space-y-4">
                    <div v-for="(signer, index) in signataires" :key="index"
                         class="p-4 rounded-lg"
                         :class="isSelfRow(index) ? 'bg-blue-50 border border-blue-200' : 'bg-gray-50 border border-gray-200'">
                      <div class="flex justify-between items-start">
                        <div>
                          <h3 class="font-semibold text-gray-800 text-lg">{{ signer.prenom }} {{ signer.nom }}
                            <span v-if="isSelfRow(index)" class="text-sm font-medium text-blue-700 ml-1">(Vous)</span>
                          </h3>
                          <p class="text-gray-600 text-sm mt-1 break-all">{{ signer.email }}</p>
                          <p class="text-gray-600 text-sm">+216 {{ signer.mobile }}</p>
                        </div>
                      </div>
                        
                    </div>
                    <p v-if="signataires.length === 0" class="text-gray-500 italic">Aucun signataire configuré.</p>
                  </div>
                </div>

                <div class="text-center mt-8 pt-6 border-t border-gray-200">
                  <button @click="goToSuiviDocument" type="button" :disabled="!isReadyToSend || isLoading" class="btn-primary py-3 px-8 text-lg w-full md:w-auto">
                    <span v-if="!isLoading">
                      <svg xmlns="http://www.w3.org/2000/svg" class="inline-block h-5 w-5 mr-2 -ml-1" viewBox="0 0 20 20" fill="currentColor">
                        <path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 16.571V11a1 1 0 112 0v5.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z" />
                      </svg>
                      Lancer la Demande de Signature
                    </span>
                    <span v-else class="flex items-center justify-center">
                      <svg class="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4" /><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" /></svg>
                      Envoi en cours...
                    </span>
                  </button>
                  <p v-if="sendError" class="mt-3 text-sm text-red-600 bg-red-50 p-2 rounded-md">{{ sendErrorMessage }}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
        <div v-if="currentStep === 2 && (fetchError || localPdfDocuments.length === 0)" class="mt-6 p-4 bg-yellow-50 text-yellow-700 border border-yellow-200 rounded-md shadow-sm text-center">
            <p class="font-semibold">Impossible d'afficher l'étape de révision.</p>
            <p>{{ fetchError ? fetchErrorMessage : "Aucun document n'est chargé." }}</p>
             <p v-if="!fetchError && localPdfDocuments.length === 0">Veuillez vérifier les étapes précédentes ou contacter le support si le problème persiste.</p>
        </div>

        <!-- Global Fetch Error Display (Primarily for step 0 failures before specific step content is shown) -->
        <div v-if="fetchError && currentStep === 0" class="mt-6 p-4 bg-red-50 text-red-700 border border-red-200 rounded-md shadow-sm text-center">
            <p class="font-semibold">Une erreur est survenue lors du chargement initial :</p>
            <p>{{ fetchErrorMessage || "Impossible de charger les données initiales." }}</p>
            <button @click="retryInitialLoad" class="mt-3 btn-secondary text-sm py-1 px-3">Réessayer</button>
        </div>
    </div>

    <div class="flex flex-col sm:flex-row justify-between mx-8 my-4 gap-4 mt-8 pt-4 border-t">
      <button type="button" class="btn-secondary py-3 px-4" @click="prevStep" :disabled="isprevStepDisabled">
        <svg class="shrink-0 size-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 12H5" /><path d="m12 19-7-7 7-7" /></svg>
        Précédent
      </button>

      <button v-if="currentStep < 2" type="button" class="btn-primary py-3 px-4" @click="nextStep" :disabled="isNextStepDisabled">
        Suivant
        <svg class="shrink-0 size-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg>
      </button>
    </div>
  </div>
</template>

<script>
import pdfview from "../components/pdfview.vue"; // Import the pdfview component
import instance from "../util/axios.js";

export default {
  name: "DemandeSignature",
  components: {
    pdfview, // Register pdfview component
  },
  data() {
    return {
      transactionIdFromUrl: null,
      currentStep: 0,
      localPdfDocuments: [],
      signataires: [{ prenom: "", nom: "", email: "", mobile: "" }],
      placedItems: { signatures: {}, paraphes: {} },
      confirmation: false,
      isLoading: false,
      isLoadingUser: false,
      isLoadingDocs: false,
      addSelfAsSigner: false,
      currentUserInfo: null,
      fetchError: false,
      fetchErrorMessage: "",
      sendError: false,
      sendErrorMessage: "",
      parallelSign: false,
      transactionSignatureType: "",
      allDocsInPdfViewViewed: false, // New: Track if all docs in pdfview are viewed
    };
  },
  watch: {
    localPdfDocuments: {
        handler(newDocs, oldDocs) {
            if (this.currentStep === 1) {
                // Basic check: if length changes, or if it's a new array instance and length is same (could mean content change)
                // A more robust check would compare doc IDs if needed.
                const oldDocIds = oldDocs ? oldDocs.map(d => d.docId).join(',') : '';
                const newDocIds = newDocs ? newDocs.map(d => d.docId).join(',') : '';

                if (newDocs.length !== oldDocs.length || oldDocIds !== newDocIds) {
                    console.log("DemandeSignature: localPdfDocuments changed while on step 1. Resetting allDocsInPdfViewViewed.");
                    this.allDocsInPdfViewViewed = false;
                }
            }
        },
        // deep: true, // Use with caution if localPdfDocuments becomes very large (base64 data)
    },
    // Optionally, a watcher for currentStep can also reset:
    // currentStep(newStep, oldStep) {
    //   if ((newStep === 1 && oldStep === 0) || (newStep === 1 && oldStep === 2)) {
    //     this.allDocsInPdfViewViewed = false;
    //   }
    // }
    // However, the logic in nextStep/prevStep handles this more directly.
  },
  computed: {
    isLoadingInitialData() { return this.isLoadingUser || this.isLoadingDocs; },
    isprevStepDisabled() { return this.currentStep === 0 || this.isLoading || this.isLoadingInitialData; },
    isNextStepDisabled() {
      const step = this.currentStep;
      const loading = this.isLoading || this.isLoadingInitialData;
      let stepValid = true;
      if (this.fetchError && step === 0 && this.localPdfDocuments.length === 0) return true; // Global fetch error prevents progress from step 0
      
      if (loading) stepValid = false;
      else if (step === 0) {
        stepValid = this.isSignatairesValid && !!this.transactionSignatureType && this.localPdfDocuments.length > 0;
      } else if (step === 1) {
        const sigsPlaced = this.placedItems.signatures && Object.keys(this.placedItems.signatures).length > 0 &&
          Object.values(this.placedItems.signatures).some(docSigs => docSigs.length > 0);
        const parsPlaced = this.placedItems.paraphes && Object.keys(this.placedItems.paraphes).length > 0 &&
          Object.values(this.placedItems.paraphes).some(docPars => docPars.length > 0);
        
        stepValid = this.localPdfDocuments.length > 0 &&
                    (sigsPlaced || parsPlaced) && // At least one item placed somewhere
                    this.confirmation &&
                    this.allDocsInPdfViewViewed; // Crucial: All documents must have been viewed in pdfview
      }
      // step >= 2 means on final step, next button is hidden
      return !stepValid || loading || step >= 2;
    },
    isSignatairesValid() {
      if (!this.signataires || this.signataires.length === 0) { return false; }
      return this.signataires.every((s) => {
        const prenom = s.prenom?.trim();
        const nom = s.nom?.trim();
        const email = s.email?.trim();
        const mobile = s.mobile?.trim();
        return !!prenom && !!nom && !!email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) && !!mobile && /^[0-9]{8}$/.test(mobile);
      });
    },
    isReadyToSend() {
      const conditions = {
        noFetchErr: !this.fetchError || (this.fetchError && this.localPdfDocuments.length > 0), // Allow send if docs loaded despite user info error
        isStep2: this.currentStep === 2,
        docsLoaded: this.localPdfDocuments?.length > 0,
        signersExist: this.signataires?.length > 0,
        signersValid: this.isSignatairesValid,
        transactionSigTypeSelected: !!this.transactionSignatureType,
        positionConfirmed: this.confirmation, // Positions from step 1 confirmed
        allDocsViewedInStep1: this.allDocsInPdfViewViewed, // All docs were viewed in pdfview during step 1
        notLoading: !this.isLoading && !this.isLoadingInitialData 
      };
      let itemsConfiguredForSending = false;
      if (this.signataires?.length > 0 && this.localPdfDocuments?.length > 0) {
        itemsConfiguredForSending = this.signataires.some(signerInfo => {
            let itemCount = 0;
            if (this.placedItems.signatures) {
                for (const [, signaturesOnDoc] of Object.entries(this.placedItems.signatures)) {
                itemCount += signaturesOnDoc.filter(sig => sig.email === signerInfo.email).length;
                }
            }
            if (this.placedItems.paraphes) {
                for (const [, paraphesOnDoc] of Object.entries(this.placedItems.paraphes)) {
                itemCount += paraphesOnDoc.filter(par => par.email === signerInfo.email).length;
                }
            }
            return itemCount > 0;
        });
      }
      // For logging validation failures
      // if (!Object.values(conditions).every(Boolean) || !itemsConfiguredForSending) {
      //    console.log("isReadyToSend failed. Conditions:", conditions, "Items configured:", itemsConfiguredForSending);
      // }
      return Object.values(conditions).every(Boolean) && itemsConfiguredForSending;
    }
  },
  methods: {
    retryInitialLoad() {
      this.fetchError = false;
      this.fetchErrorMessage = "";
      this.isLoadingUser = false;
      this.isLoadingDocs = false;
      this.localPdfDocuments = [];
      this.signataires = [{ prenom: "", nom: "", email: "", mobile: "" }];
      this.addSelfAsSigner = false; 
      this.currentUserInfo = null; 
      this.transactionSignatureType = "";
      this.parallelSign = false;
      this.currentStep = 0;
      this.confirmation = false;
      this.placedItems = { signatures: {}, paraphes: {} };
      this.allDocsInPdfViewViewed = false; // Reset this flag too
      this.loadInitialData();
    },
    loadInitialData() {
      if (!this.transactionIdFromUrl) {
        this.fetchError = true; this.fetchErrorMessage = "ID transaction manquant!"; return;
      }
      this.fetchError = false;
      this.fetchErrorMessage = '';
      
      Promise.allSettled([this.getpdfs(), this.fetchUserInfo()]).then(results => {
        let pdfLoadSucceeded = results[0].status === 'fulfilled' && results[0].value === 'pdf_load_success_marker';
        
        if (!pdfLoadSucceeded) {
            if(!this.fetchError) { 
                this.fetchError = true;
                this.fetchErrorMessage = "Échec critique du chargement des documents PDF initiaux.";
            }
        }
      });
    },
    logPdfViewError(errorPayload) {
      console.error("Erreur de pdfview:", errorPayload.context, errorPayload.message);
      // Potentially set a user-facing error message if critical
    },
    clearFetchError() { this.fetchError = false; this.fetchErrorMessage = ''; },
    
    nextStep() {
      if (this.currentStep < 2 && !this.isNextStepDisabled) {
        if (this.currentStep === 0) { // Moving from Step 0 to Step 1
            this.allDocsInPdfViewViewed = false; // Reset for Step 1
        }
        this.currentStep++;
      }
    },
    prevStep() {
      if (this.currentStep > 0 && !this.isprevStepDisabled) {
        const oldStep = this.currentStep;
        this.currentStep--;
        
        if (this.currentStep !== 1) { // If we are NOT on step 1 anymore
          this.confirmation = false;
        }
        if (oldStep === 2 && this.currentStep === 1) { // Moved from step 2 BACK to step 1
            this.allDocsInPdfViewViewed = false; // Force re-viewing
        }
      }
    },
    handleAllDocumentsViewedFromPdfView() {
      console.log("DemandeSignature: Received all-documents-viewed event from pdfview.");
      this.allDocsInPdfViewViewed = true;
    },

    addRow() { if (!this.isLoadingInitialData && !this.isLoading) { this.signataires.push({ prenom: "", nom: "", email: "", mobile: "" }); } },
    removeRow(index) { 
      if (this.isSelfRow(index) && this.signataires.length === 1 && this.addSelfAsSigner) {
        this.clearSelfSigner(); 
        this.addSelfAsSigner = false;
        // Do not add a new row if it was the self-signer only.
        return;
      }
      if (!this.isLoading && !this.isLoadingInitialData) { 
        const wasSelf = this.isSelfRow(index); 
        this.signataires.splice(index, 1); 
        if (wasSelf) {
          this.addSelfAsSigner = false; 
        }
        // Only add a new row if the list becomes completely empty AND self-signer is not active
        if (this.signataires.length === 0 && !this.addSelfAsSigner) {
            this.addRow(); 
        }
      } 
    },
    canRemoveSigner(index) { 
      // If it's the self-signer and the only signer, prevent removal.
      // User should uncheck "Je suis un signataire" to clear it.
      if (this.isSelfRow(index) && this.signataires.length === 1) {
          return false; 
      }
      return true;
    },
    isSelfRow(index) { return index === 0 && this.addSelfAsSigner; },
    async fetchUserInfo() {
      this.isLoadingUser = true;
      let userSpecificFetchErrorOccurred = false; // Local flag for this function's scope
      try {
        const r = await instance.get("/protected-resource/User");
        this.currentUserInfo = r.data;
        if (this.addSelfAsSigner) this.populateSelfSigner();
        
        // If a global fetchError was due to user info, but PDFs loaded, clear global error
        if (this.fetchError && this.fetchErrorMessage.includes("informations utilisateur")) {
            if (this.localPdfDocuments.length > 0) { // Check if PDFs are okay
                this.fetchError = false;
                this.fetchErrorMessage = "";
            }
        }
        return 'user_load_success_marker'; // For Promise.allSettled tracking
      } catch (e) {
        userSpecificFetchErrorOccurred = true;
        const userErrorMessage = e.response?.data?.message || "Erreur lors du chargement des informations utilisateur.";
        this.currentUserInfo = null;
        if (this.addSelfAsSigner) this.addSelfAsSigner = false; // Can't be self if info fails
        console.error("User info fetch failed:", e);

        // Update global fetch error state:
        // If a global error exists AND it's NOT about user info, append.
        // Else, set the global error to be about user info.
        if (this.fetchError && this.fetchErrorMessage && !this.fetchErrorMessage.includes("informations utilisateur")) {
            this.fetchErrorMessage += ` (Info utilisateur: ${userErrorMessage})`;
        } else {
            this.fetchError = true; // Set or keep global error if it was already user-related
            this.fetchErrorMessage = userErrorMessage;
        }
        return Promise.reject({ message: "Err infos user.", critical: false, originalError: e }); // non-critical for allSettled if PDF can still load
      } finally {
        this.isLoadingUser = false;
      }
    },
    populateSelfSigner() {
      if (!this.currentUserInfo) { 
        if (!this.isLoadingUser) { // Avoid re-fetching if already in progress
          this.fetchUserInfo().then(() => {
            if (this.currentUserInfo && this.addSelfAsSigner) this.populateSelfSigner();
            else if (this.addSelfAsSigner) this.addSelfAsSigner = false; // Fetch failed or still no info
          });
        }
        return; 
      }
      // Ensure there's a slot for the self-signer at index 0
      if (this.signataires.length === 0) {
        this.signataires.push({ prenom: "", nom: "", email: "", mobile: "" });
      }
      // Clean and format mobile number
      let mobile = this.currentUserInfo.phoneNumber || "";
      mobile = mobile.replace(/[^0-9]/g, ''); // Remove non-digits
      if (mobile.startsWith('216') && mobile.length > 3) { // Remove +216 prefix if present
        mobile = mobile.substring(3);
      }
      mobile = /^[0-9]{8}$/.test(mobile) ? mobile : ""; // Validate 8 digits, else clear

      this.signataires[0] = {
        ...this.signataires[0], // Preserve other potential fields if any
        prenom: this.currentUserInfo.firstName || "",
        nom: this.currentUserInfo.lastName || "",
        email: this.currentUserInfo.email || "",
        mobile: mobile,
      };
    },
    clearSelfSigner() {
      if (this.signataires.length > 0 && this.isSelfRow(0)) { // Only clear if it IS the self-signer row
        this.signataires[0] = { prenom: "", nom: "", email: "", mobile: "" };
      } else if (this.signataires.length === 0) { // If list was empty, add a blank row
        this.addRow();
      }
    },
    toggleSelfSigner() { 
      if (this.addSelfAsSigner) { 
        if (this.currentUserInfo) {
            this.populateSelfSigner(); 
        } else if (!this.isLoadingUser) { // Avoid triggering fetch if already loading
          this.fetchUserInfo(); // fetchUserInfo will call populateSelfSigner on success
        }
      } else { 
        this.clearSelfSigner(); 
        if (this.signataires.length === 0) this.addRow(); // Ensure at least one row if not self-signing
      } 
    },
    async getpdfs() {
      if (!this.transactionIdFromUrl) return Promise.reject({ message: "No trans ID for getpdfs", critical: true });

      this.isLoadingDocs = true;
      try {
        const r = await instance.get(`/protected-resource/Transaction/getpdfs/${this.transactionIdFromUrl}`);
        if (r.data && Array.isArray(r.data) && r.data.length > 0) {
          this.localPdfDocuments = r.data.map(d => ({ 
              docId: d.pdfId || d.PDFId, // Handle potential case variations
              docBase64: d.base64Data || d.Base64Data, 
              fileName: d.name || d.Name || `Doc_${d.pdfId || d.PDFId}.pdf`, // Default filename
              pdfsize: d.taille || d.Taille || 0 // Default size
            }));
          // Validate crucial fields
          if (this.localPdfDocuments.some(d => !d.docId || !d.docBase64)) {
             this.localPdfDocuments = []; // Clear partially loaded data
             this.fetchError = true; this.fetchErrorMessage = "Erreur de format des documents reçus (données manquantes).";
             console.error("Malformed PDF data from API:", r.data);
             throw { message: "Err format docs.", critical: true }; // Propagate as critical
          }
           // If global error was about PDFs, clear it now that they are loaded
           if (this.fetchError && (this.fetchErrorMessage.includes("documents PDF") || this.fetchErrorMessage.includes("document n'a été trouvé"))) {
               this.fetchError = false; 
               this.fetchErrorMessage = ""; 
           }
           return 'pdf_load_success_marker';
        } else if (r.data && Array.isArray(r.data) && r.data.length === 0) {
            this.localPdfDocuments = [];
            this.fetchError = true; this.fetchErrorMessage = "Aucun document n'a été trouvé pour cette transaction.";
            throw { message: "No documents found.", critical: true };
        } else {
          this.localPdfDocuments = []; this.fetchError = true; this.fetchErrorMessage = "Réponse API invalide pour les documents (format non-Array ou données absentes).";
           console.error("Invalid API response for PDFs:", r.data);
          throw { message: "Réponse API invalide (docs).", critical: true };
        }
      } catch (e) {
        this.localPdfDocuments = []; // Ensure it's cleared on any error path
        // If the error is not one we threw with 'critical' flag, assume a generic network/API error for PDFs
        if (e.critical === undefined) { // Handles standard JS errors or Axios errors without our flag
            this.fetchError = true; 
            this.fetchErrorMessage = e.response?.data?.message || e.message || "Erreur lors du chargement des documents.";
            console.error("PDF fetch failed:", e);
            throw { message: "Err chargement docs (API).", critical: true, originalError: e }; // Standardize to our critical error format
        }
        throw e; // Re-throw our custom critical errors or those from Promise.reject
      } finally {
        this.isLoadingDocs = false;
      }
    },
    handleItemPositions(positions) {
      this.placedItems = positions;
    },
    getDocumentName(docId) {
      const doc = this.localPdfDocuments.find(d => d.docId === docId);
      return doc ? doc.fileName : 'Document inconnu';
    },
    getItemsForSigner(signerEmail) {
      const items = [];
      if (this.placedItems.signatures) {
        Object.values(this.placedItems.signatures).forEach(docSigs => {
          docSigs.filter(sig => sig.email === signerEmail).forEach(sig => items.push({ ...sig, itemType: 'Signature' }));
        });
      }
      if (this.placedItems.paraphes) {
        Object.values(this.placedItems.paraphes).forEach(docPars => {
          docPars.filter(par => par.email === signerEmail).forEach(par => items.push({ ...par, itemType: 'Paraphe' }));
        });
      }
      return items;
    },
    async goToSuiviDocument() {
      if (!this.isReadyToSend) {
        let detailedError = "";
        if (!(this.localPdfDocuments?.length > 0)) detailedError += " Aucun document chargé.";
        if (!(this.signataires?.length > 0 && this.isSignatairesValid)) detailedError += " Informations signataires invalides/manquantes.";
        if (!this.transactionSignatureType) detailedError += " Type de signature non sélectionné.";
        if (!this.confirmation) detailedError += " Positions non confirmées.";
        if (!this.allDocsInPdfViewViewed && this.currentStep ===2) detailedError += " Tous les documents n'ont pas été visualisés à l'étape précédente.";
        
        let itemsTrulyPlaced = this.signataires.some(signerInfo => this.getItemsForSigner(signerInfo.email).length > 0);
        if(!itemsTrulyPlaced && this.localPdfDocuments?.length > 0 && this.signataires?.length > 0) detailedError += " Aucun élément (signature/paraphe) positionné.";

        this.sendErrorMessage = `La demande n'est pas prête à être envoyée.${detailedError ? detailedError : ' Conditions non remplies.'}`;
        this.sendError = true;
        return;
      }
      this.isLoading = true; this.sendError = false; this.sendErrorMessage = "";

      try {
        const sigConfArray = [];
        this.signataires.forEach(signerInfo => {
          const phoneNumber = signerInfo.mobile ? `+216${signerInfo.mobile}` : "";
          const signerDataPayload = {
            signer: {
              firstName: signerInfo.prenom,
              lastName: signerInfo.nom,
              email: signerInfo.email,
              phoneNumber: phoneNumber
            },
            sigType: this.transactionSignatureType,
            sigMode: "ByEmail",
            docsConfigs: [],
            receiveDocument: true,
            redirectionUrl: {
              succesUrl: window.location.origin + "/home",
              failedUrl: window.location.origin + "/home"
            }
          };

          const relevantDocIds = new Set();
          if (this.placedItems.signatures) {
            Object.entries(this.placedItems.signatures).forEach(([docId, signaturesOnDoc]) => {
              if (signaturesOnDoc.some(sig => sig.email === signerInfo.email)) {
                relevantDocIds.add(docId);
              }
            });
          }
          if (this.placedItems.paraphes) {
            Object.entries(this.placedItems.paraphes).forEach(([docId, paraphesOnDoc]) => {
              if (paraphesOnDoc.some(par => par.email === signerInfo.email)) {
                relevantDocIds.add(docId);
              }
            });
          }
    
          relevantDocIds.forEach(docId => {
            if (this.localPdfDocuments.some(ld => ld.docId === docId)) {
              const docConfigEntry = {
                page: 1, 
                xAxis: 0,
                yAxis: 0,
                neoDocId: docId,
                paraphsX: 0,
                paraphsY: 0
              };
              let itemPlacedOnThisDoc = false;
              let pageForEntry; 
              
              if (this.placedItems.signatures && this.placedItems.signatures[docId]) {
                const signature = this.placedItems.signatures[docId].find(sig => sig.email === signerInfo.email);
                if (signature) {
                  pageForEntry = signature.page; // This is 1-based from pdfview
                  docConfigEntry.xAxis = Number(signature.pdfX) || 0; 
                  docConfigEntry.yAxis = Number(signature.pdfY) || 0;
                  itemPlacedOnThisDoc = true;
                }
              }
    
              if (this.placedItems.paraphes && this.placedItems.paraphes[docId]) {
                const paraphe = this.placedItems.paraphes[docId].find(par => par.email === signerInfo.email);
                if (paraphe) {
                  if (!itemPlacedOnThisDoc) { 
                    pageForEntry = paraphe.page; // This is 1-based from pdfview
                  }
                  docConfigEntry.paraphsX = Number(paraphe.pdfX) || 0; 
                  docConfigEntry.paraphsY = Number(paraphe.pdfY) || 0;
                  itemPlacedOnThisDoc = true;
                }
              }
              
              if (itemPlacedOnThisDoc) {
                docConfigEntry.page = (pageForEntry && pageForEntry > 0) ? pageForEntry : 1; 
                signerDataPayload.docsConfigs.push(docConfigEntry);
              }
            }
          });
          
          if (signerDataPayload.docsConfigs.length > 0) {
            sigConfArray.push(signerDataPayload);
          }
        });

        if (sigConfArray.length === 0) {
          this.sendError = true;
          this.sendErrorMessage = "Aucun signataire avec des signatures ou paraphes positionnés sur les documents.";
          this.isLoading = false; return;
        }
        
        const payload = { sigConf: sigConfArray, observers: [], lang: "fr", parallelSignatures: this.parallelSign, message: "Veuillez signer ce document", callbackUrl: "" };
        // console.log("Full Payload to API:", JSON.stringify(payload, null, 2));

        const response = await instance.post(
          `/protected-resource/Transaction/${this.transactionIdFromUrl}/lunch`,
          payload
        );
        const res = response.data;
        if (res.nextSigner && res.transId) { 
             this.$router.push(`/sign/Demande/${res.nextSigner}/trans/${res.transId}`); 
        } else if (res.succesMessage || (response.status >= 200 && response.status < 300 && !res.errorMessage && !res.nextSigner) ) {
            this.$router.push("/home"); 
        } else { 
            this.sendError = true;
            this.sendErrorMessage = res.errorMessage || res.message || "Réponse inattendue après l'envoi de la demande.";
            console.error("Unexpected API response after launch:", res);
        }
      } catch (e) {
        this.sendError = true;
        this.sendErrorMessage = e.response?.data?.message || e.response?.data?.errorMessage || e.message || "Erreur lors de l'envoi de la demande.";
        console.error("Error in goToSuiviDocument API call:", e.response || e);
      }
      finally { this.isLoading = false; }
    },
    goToUpload() { this.$router.push({ name: 'ChargePdfs' }); }, 
    formatBytes(bytes, decimals = 1) { if (!+bytes) return '0 Octets'; const k = 1024; const dm = decimals < 0 ? 0 : decimals; const sizes = ['Octets', 'Ko', 'Mo', 'Go', 'To']; const i = Math.floor(Math.log(bytes) / Math.log(k)); return `${parseFloat((bytes / Math.pow(k, i)).toFixed(dm))} ${sizes[i]}` }
  },
  created() {
    this.transactionIdFromUrl = this.$route.params.transID;
    this.loadInitialData();
  },
};
</script>

<style scoped>
.input-field { display: block; width: 100%; border-radius: 0.5rem; font-size: .875rem; border-width: 1px; padding-left: .75rem; padding-right: .75rem; padding-top: .5rem; padding-bottom: .5rem; }
.input-field:focus { box-shadow: var(--tw-ring-offset-shadow, 0 0 #0000), var(--tw-ring-shadow, 0 0 #0000), var(--tw-shadow, 0 0 #0000); border-color: #3b82f6; --tw-ring-color: rgb(59 130 246 / 1); }
input:disabled, select:disabled, .input-disabled { opacity: .7; } 
.input-enabled { background-color: #fff; border-color: #d1d5db; }
.input-disabled { cursor: not-allowed; background-color: #f3f4f6; border-color: #e5e7eb; }
.input-tel-wrapper { display: flex; align-items: center; overflow: hidden; border-radius: 0.5rem; border-width: 1px; }
.input-tel-wrapper:focus-within { box-shadow: var(--tw-ring-offset-shadow, 0 0 #0000), var(--tw-ring-shadow, 0 0 #0000), var(--tw-shadow, 0 0 #0000); border-color: #3b82f6; --tw-ring-color: rgb(59 130 246 / 1); }
.input-tel-prefix { display: flex; height: 100%; align-items: center; border-right-width: 1px; background-color: rgb(249 250 251 / 1); padding-left: .75rem; padding-right: .25rem; color: rgb(107 114 128 / 1); border-color: #d1d5db; }
.input-tel { display: block; width: 100%; border-width: 0px; padding-left: .75rem; padding-right: .75rem; padding-top: .5rem; padding-bottom: .5rem; font-size: .875rem; }
.input-tel:focus { outline: 2px solid transparent; outline-offset: 2px; --tw-ring-shadow: 0 0 #0000; }
.input-tel:disabled { opacity: .7; }
.input-tel.input-enabled { background-color: #fff; }
.input-tel.input-disabled { cursor: not-allowed; background-color: #f3f4f6; }
.add-signer-btn { display: inline-flex; align-items: center; gap: .25rem; border-radius: 9999px; border-width: 1px; border-style: dashed; background-color: #fff; padding-left: 1rem; padding-right: 1rem; padding-top: .375rem; padding-bottom: .375rem; font-size: .875rem; font-weight: 500; color: rgb(31 41 55 / 1); border-color: #9ca3af; }
.add-signer-btn:disabled { opacity: .5; cursor:not-allowed; }
.add-signer-btn:hover:not(:disabled) { background-color: rgb(243 244 246 / 1); }
.add-signer-btn:focus { outline: 2px solid transparent; outline-offset: 2px; box-shadow: var(--tw-ring-offset-shadow, 0 0 #0000), var(--tw-ring-shadow, 0 0 #0000), var(--tw-shadow, 0 0 #0000); --tw-ring-color: rgb(59 130 246 / 1); }

.review-card { background-color: rgb(255 255 255 / 1); padding: 1.5rem; border-radius: 0.5rem; box-shadow: 0 4px 6px -1px rgba(0,0,0,.1),0 2px 4px -2px rgba(0,0,0,.1); border-width: 1px; border-color: #e5e7eb; }
.review-card-title { margin-bottom: 1rem; font-size: 1.125rem; line-height: 1.75rem; font-weight: 600; color: rgb(55 65 81 / 1); border-bottom-width: 1px; padding-bottom: 0.75rem; border-color: #e5e7eb; }
.review-item { display: flex; align-items: center; justify-content: space-between; border-bottom-width: 1px; padding-bottom: .75rem; border-color: #f3f4f6;}
.review-item:last-child { border-bottom-width: 0px; }

.btn-primary { transition-property: all; transition-timing-function: cubic-bezier(.4, 0, .2, 1); transition-duration: .15s; display: inline-flex; align-items: center; justify-content: center; gap: .5rem; border-radius: 0.5rem; border-width: 1px; border-color: transparent; background-color: rgb(37 99 235 / 1); font-size: .875rem; font-weight: 500; color: rgb(255 255 255 / 1); }
.btn-primary:disabled { opacity: .5; cursor: not-allowed; }
.btn-primary:hover:not(:disabled) { background-color: rgb(29 78 216 / 1); }
.btn-primary:focus { outline: 2px solid transparent; outline-offset: 2px; background-color: rgb(29 78 216 / 1); }
.btn-secondary { transition-property: all; transition-timing-function: cubic-bezier(.4, 0, .2, 1); transition-duration: .15s; display: inline-flex; align-items: center; justify-content: center; gap: .5rem; border-radius: 0.5rem; border-width: 1px; border-color: #e5e7eb; background-color: rgb(255 255 255 / 1); font-size: .875rem; font-weight: 500; color: rgb(31 41 55 / 1); box-shadow: 0 1px 2px 0 rgba(0,0,0,.05); }
.btn-secondary:disabled { opacity: .5; cursor: not-allowed; }
.btn-secondary:hover:not(:disabled) { background-color: rgb(243 244 246 / 1); }
.btn-secondary:focus { outline: 2px solid transparent; outline-offset: 2px; background-color: rgb(243 244 246 / 1); }


</style>