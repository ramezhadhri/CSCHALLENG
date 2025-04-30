<template>
  <div class="">
    <div class="fixed top-4 left-1/2 transform -translate-x-1/2 z-50 space-y-3 w-96 max-w-full">
  <div 
    v-for="alert in alerts" 
    :key="alert.id"
    :class="{
      'bg-teal-100 border-teal-500': alert.type === 'success',
      'bg-red-100 border-red-500': alert.type === 'error'
    }"
    class="border-l-4 rounded-lg p-4 shadow-lg"
    role="alert"
  >
    <div class="flex">
      <div class="shrink-0">
        <span 
          :class="{
            'bg-teal-500 text-white': alert.type === 'success',
            'bg-red-500 text-white': alert.type === 'error'
          }" 
          class="inline-flex justify-center items-center size-8 rounded-full"
        >
          <svg 
            class="shrink-0 size-4" 
            xmlns="http://www.w3.org/2000/svg" 
            width="24" 
            height="24" 
            viewBox="0 0 24 24" 
            fill="none" 
            stroke="currentColor" 
            stroke-width="2" 
            stroke-linecap="round" 
            stroke-linejoin="round"
          >
            <path v-if="alert.type === 'success'" d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z"></path>
            <path v-if="alert.type === 'success'" d="m9 12 2 2 4-4"></path>
            <path v-if="alert.type === 'error'" d="M18 6 6 18"></path>
            <path v-if="alert.type === 'error'" d="m6 6 12 12"></path>
          </svg>
        </span>
      </div>
      <div class="ms-3">
        <h3 class="text-gray-800 font-semibold">
          {{ alert.title || (alert.type === 'success' ? 'Success' : 'Error') }}
        </h3>
        <p class="text-sm text-gray-700">
          {{ alert.message }}
        </p>
      </div>
      <button 
        @click="removeAlert(alert.id)"
        class="ms-auto -mx-1.5 -my-1.5 p-1.5 inline-flex items-center justify-center rounded-lg"
        :class="{
          'text-teal-800 hover:bg-teal-200': alert.type === 'success',
          'text-red-800 hover:bg-red-200': alert.type === 'error'
        }"
      >
        <span class="sr-only">Close</span>
        <svg class="shrink-0 size-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M18 6 6 18"></path>
          <path d="m6 6 12 12"></path>
        </svg>
      </button>
    </div>
  </div>
</div>
    <div class="">
      <div v-if="currentStep === 0">
        <div class="flex flex-col justify-center">
          <div class="w-full my-8">
            <ul class="relative flex flex-col md:flex-row gap-2 my-4 mx-8">
              <li
                class="md:shrink md:basis-0 flex-1 group flex gap-x-2 md:block"
              >
                <div
                  class="min-w-7 min-h-7 flex flex-col items-center md:w-full md:inline-flex md:flex-wrap md:flex-row text-xs align-middle"
                >
                  <span
                    class="size-7 flex justify-center items-center shrink-0 bg-[#2563eb] font-medium text-gray-100 rounded-full"
                  >
                    1
                  </span>
                  <div
                    class="mt-2 w-px h-full md:mt-0 md:ms-2 md:w-full md:h-px md:flex-1 bg-gray-200 group-last:hidden"
                  ></div>
                </div>
                <div class="grow md:grow-0 md:mt-3 pb-5">
                  <span class="block text-sm font-medium text-gray-800">
                    Chargez des documents
                  </span>
                  <p class="text-sm text-gray-500">
                    Chargez vos documents PDF à faire signer
                  </p>
                </div>
              </li>

              <li
                class="md:shrink md:basis-0 flex-1 group flex gap-x-2 md:block"
              >
                <div
                  class="min-w-7 min-h-7 flex flex-col items-center md:w-full md:inline-flex md:flex-wrap md:flex-row text-xs align-middle"
                >
                  <span
                    class="size-7 flex justify-center items-center shrink-0 bg-gray-100 font-medium text-gray-800 rounded-full"
                  >
                    2
                  </span>
                  <div
                    class="mt-2 w-px h-full md:mt-0 md:ms-2 md:w-full md:h-px md:flex-1 bg-gray-200 group-last:hidden"
                  ></div>
                </div>
                <div class="grow md:grow-0 md:mt-3 pb-5">
                  <span class="block text-sm font-medium text-gray-800">
                    Saisissez les signataires.
                  </span>
                  <p class="text-sm text-gray-500">
                    Saisissez les signataires qui vont signer votre document.
                  </p>
                </div>
              </li>

              <li
                class="md:shrink md:basis-0 flex-1 group flex gap-x-2 md:block"
              >
                <div
                  class="min-w-7 min-h-7 flex flex-col items-center md:w-full md:inline-flex md:flex-wrap md:flex-row text-xs align-middle"
                >
                  <span
                    class="size-7 flex justify-center items-center shrink-0 bg-gray-100 font-medium text-gray-800 rounded-full"
                  >
                    3
                  </span>
                  <div
                    class="mt-2 w-px h-full md:mt-0 md:ms-2 md:w-full md:h-px md:flex-1 bg-gray-200 group-last:hidden"
                  ></div>
                </div>
                <div class="grow md:grow-0 md:mt-3 pb-5">
                  <span class="block text-sm font-medium text-gray-800">
                    Positionnez les signatures
                  </span>
                  <p class="text-sm text-gray-500">
                    Positionnez les signatures à l'endroit souhaité .
                  </p>
                </div>
              </li>
              <li
                class="md:shrink md:basis-0 flex-1 group flex gap-x-2 md:block"
              >
                <div
                  class="min-w-7 min-h-7 flex flex-col items-center md:w-full md:inline-flex md:flex-wrap md:flex-row text-xs align-middle"
                >
                  <span
                    class="size-7 flex justify-center items-center shrink-0 bg-gray-100 font-medium text-gray-800 rounded-full"
                  >
                    4
                  </span>
                  <div
                    class="mt-2 w-px h-full md:mt-0 md:ms-2 md:w-full md:h-px md:flex-1 bg-gray-200 group-last:hidden"
                  ></div>
                </div>
                <div class="grow md:grow-0 md:mt-3 pb-5">
                  <span class="block text-sm font-medium text-gray-800">
                    Demandez une signature
                  </span>
                  <p class="text-sm text-gray-500">
                    Envoyez votre demande de signature
                  </p>
                </div>
              </li>
            </ul>
          </div>
          <div class="block">
            <div class="mx-8">
              <h1 class="text-start text-2xl font-bold">
                Chargez vos documents PDF :
              </h1>
            </div>
            <div class="mx-8 my-4 flex flex-col sm:flex-row items-center">
              <div class="sm:mb-0 mb-2"><h1 class="mx-2">Document PDF :</h1></div>
              <div class="mx-2 overflow-hidden rounded-xl w-full sm:w-auto">
                <input
                  type="file"
                  accept="application/pdf"
                  @change="handlepdf"
                  multiple
                  class="block w-full text-sm text-gray-500 file:me-4 file:rounded-xl file:py-2 file:border-1 file:text-sm file:font-semibold file:bg-blue-600 file:text-white hover:file:bg-blue-700 file:disabled:opacity-50 file:disabled:pointer-events-none"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
      <div v-if="currentStep === 1">
        <div class="flex flex-col justify-center">
          <div class="w-full my-8">
            <ul class="relative flex flex-col md:flex-row gap-2 my-4 mx-8">
              <li
                class="md:shrink md:basis-0 flex-1 group flex gap-x-2 md:block"
              >
                <div
                  class="min-w-7 min-h-7 flex flex-col items-center md:w-full md:inline-flex md:flex-wrap md:flex-row text-xs align-middle"
                >
                  <span
                    class="size-7 flex justify-center items-center shrink-0 bg-[#2563eb] font-medium text-gray-100 rounded-full"
                  >
                    1
                  </span>
                  <div
                    class="mt-2 w-px h-full md:mt-0 md:ms-2 md:w-full md:h-px md:flex-1 bg-gray-200 group-last:hidden"
                  ></div>
                </div>
                <div class="grow md:grow-0 md:mt-3 pb-5">
                  <span class="block text-sm font-medium text-gray-800">
                    Chargez des documents
                  </span>
                  <p class="text-sm text-gray-500">
                    Chargez vos documents PDF à faire signer
                  </p>
                </div>
              </li>

              <li
                class="md:shrink md:basis-0 flex-1 group flex gap-x-2 md:block"
              >
                <div
                  class="min-w-7 min-h-7 flex flex-col items-center md:w-full md:inline-flex md:flex-wrap md:flex-row text-xs align-middle"
                >
                  <span
                    class="size-7 flex justify-center items-center shrink-0 bg-[#2563eb] font-medium text-gray-100 rounded-full"
                  >
                    2
                  </span>
                  <div
                    class="mt-2 w-px h-full md:mt-0 md:ms-2 md:w-full md:h-px md:flex-1 bg-gray-200 group-last:hidden"
                  ></div>
                </div>
                <div class="grow md:grow-0 md:mt-3 pb-5">
                  <span class="block text-sm font-medium text-gray-800">
                    Saisissez les signataires.
                  </span>
                  <p class="text-sm text-gray-500">
                    Saisissez les signataires qui vont signer votre document.
                  </p>
                </div>
              </li>

              <li
                class="md:shrink md:basis-0 flex-1 group flex gap-x-2 md:block"
              >
                <div
                  class="min-w-7 min-h-7 flex flex-col items-center md:w-full md:inline-flex md:flex-wrap md:flex-row text-xs align-middle"
                >
                  <span
                    class="size-7 flex justify-center items-center shrink-0 bg-gray-100 font-medium text-gray-800 rounded-full"
                  >
                    3
                  </span>
                  <div
                    class="mt-2 w-px h-full md:mt-0 md:ms-2 md:w-full md:h-px md:flex-1 bg-gray-200 group-last:hidden"
                  ></div>
                </div>
                <div class="grow md:grow-0 md:mt-3 pb-5">
                  <span class="block text-sm font-medium text-gray-800">
                    Positionnez les signatures
                  </span>
                  <p class="text-sm text-gray-500">
                    Positionnez les signatures à l'endroit souhaité .
                  </p>
                </div>
              </li>
              <li
                class="md:shrink md:basis-0 flex-1 group flex gap-x-2 md:block"
              >
                <div
                  class="min-w-7 min-h-7 flex flex-col items-center md:w-full md:inline-flex md:flex-wrap md:flex-row text-xs align-middle"
                >
                  <span
                    class="size-7 flex justify-center items-center shrink-0 bg-gray-100 font-medium text-gray-800 rounded-full"
                  >
                    4
                  </span>
                  <div
                    class="mt-2 w-px h-full md:mt-0 md:ms-2 md:w-full md:h-px md:flex-1 bg-gray-200 group-last:hidden"
                  ></div>
                </div>
                <div class="grow md:grow-0 md:mt-3 pb-5">
                  <span class="block text-sm font-medium text-gray-800">
                    Demandez une signature
                  </span>
                  <p class="text-sm text-gray-500">
                    Envoyez votre demande de signature
                  </p>
                </div>
              </li>
            </ul>
          </div>
         
        <h2 class="text-xl sm:text-2xl font-bold mb-2 text-gray-800 text-center">
          Saisissez les signataires
        </h2>
        <p class="text-md font-medium mb-6 text-gray-500 text-center">
          Attention : saisissez les signataires par ordre de signature souhaité (si applicable).
        </p>
        <div class="space-y-6">
            <div
              v-for="(row, index) in signataires"
              :key="`signer-${index}`"
              class="border border-gray-300 rounded-lg p-4 relative bg-white shadow-sm transition-shadow hover:shadow-md"
            >
              <button
                  @click="removeRow(index)"
                  :disabled="signataires.length <= 1 || isLoading"
                  class="absolute top-2 right-2 text-red-500 hover:text-red-700 disabled:opacity-40 disabled:cursor-not-allowed p-1 rounded-full hover:bg-red-100 focus:outline-none focus:ring-2 focus:ring-red-400 focus:ring-offset-1"
                  aria-label="Supprimer Signataire"
                >
                 <svg class="w-5 h-5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                   <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clip-rule="evenodd" />
                 </svg>
              </button>
              <p class="text-lg font-semibold mb-3 text-blue-700">Signataire {{ index + 1 }}</p>
               <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                 <div>
                    <label :for="'prenom-' + index" class="block text-sm font-medium text-gray-700 mb-1">Prénom*</label>
                    <input
                      :id="'prenom-' + index"
                      v-model.trim="row.prenom"
                      type="text"
                      required
                      :disabled="isLoading"
                      class="py-2 px-3 block w-full border border-gray-300 rounded-lg text-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 disabled:opacity-70 bg-white"
                      placeholder="Prénom"
                    />
                 </div>
                 <div>
                    <label :for="'nom-' + index" class="block text-sm font-medium text-gray-700 mb-1">Nom*</label>
                    <input
                      :id="'nom-' + index"
                      v-model.trim="row.nom"
                      type="text"
                      required
                      :disabled="isLoading"
                      class="py-2 px-3 block w-full border border-gray-300 rounded-lg text-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 disabled:opacity-70 bg-white"
                      placeholder="Nom"
                    />
                </div>
                </div>

               <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                  <div>
                    <label :for="'email-' + index" class="block text-sm font-medium text-gray-700 mb-1">Email*</label>
                      <input
                        :id="'email-' + index"
                        v-model.trim="row.email"
                        type="email"
                        required
                        :disabled="isLoading"
                        class="py-2 px-3 block w-full border border-gray-300 rounded-lg text-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 disabled:opacity-70 bg-white"
                        placeholder="exemple@email.com"
                      />
                 </div>
                  <div>
                    <label :for="'mobile-' + index" class="block text-sm font-medium text-gray-700 mb-1">Mobile* <span class="text-xs text-gray-500">(Format: 98123456)</span></label>
                    <div class="flex items-center border border-gray-300 rounded-lg focus-within:border-blue-500 focus-within:ring-1 focus-within:ring-blue-500 overflow-hidden bg-white">
                      <span class="pl-3 pr-1 text-gray-500 bg-gray-50 h-full flex items-center border-r border-gray-300">+216</span>
                      <input
                        :id="'mobile-' + index"
                        v-model.trim="row.mobile"
                        type="tel"
                        required
                        :disabled="isLoading"
                        class="py-2 px-3 block w-full text-sm border-0 focus:outline-none focus:ring-0 disabled:opacity-70"
                        placeholder="XXXXXXXX"
                        pattern="[0-9]{8}"
                        title="Entrez 8 chiffres tunisiens (ex: 98123456)"
                      />
                    </div>
                  </div>
               </div>
            </div>

            <div class="text-center mt-6">
               <button
                  @click="addRow"
                  :disabled="isLoading"
                  class="py-1.5 px-4 inline-flex items-center gap-x-1 text-sm font-medium rounded-full border border-dashed border-gray-400 bg-white text-gray-800 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50"
                >
                  <svg class="shrink-0 size-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M5 12h14"></path>
                    <path d="M12 5v14"></path>
                  </svg>
                  Ajouter Signataire
               </button>
            </div>
        </div>
      </div>

        </div>
      
      <div v-if="currentStep === 2">
        <div class="flex flex-col justify-center">
          <div class="w-full my-8">
            <ul class="relative flex flex-col md:flex-row gap-2 my-4 mx-8">
              <!-- Item -->
              <li
                class="md:shrink md:basis-0 flex-1 group flex gap-x-2 md:block"
              >
                <div
                  class="min-w-7 min-h-7 flex flex-col items-center md:w-full md:inline-flex md:flex-wrap md:flex-row text-xs align-middle"
                >
                  <span
                    class="size-7 flex justify-center items-center shrink-0 bg-[#2563eb] font-medium text-gray-100 rounded-full"
                  >
                    1
                  </span>
                  <div
                    class="mt-2 w-px h-full md:mt-0 md:ms-2 md:w-full md:h-px md:flex-1 bg-gray-200 group-last:hidden"
                  ></div>
                </div>
                <div class="grow md:grow-0 md:mt-3 pb-5">
                  <span class="block text-sm font-medium text-gray-800">
                    Chargez des documents
                  </span>
                  <p class="text-sm text-gray-500">
                    Chargez vos documents PDF à faire signer
                  </p>
                </div>
              </li>
              <!-- End Item -->

              <!-- Item -->
              <li
                class="md:shrink md:basis-0 flex-1 group flex gap-x-2 md:block"
              >
                <div
                  class="min-w-7 min-h-7 flex flex-col items-center md:w-full md:inline-flex md:flex-wrap md:flex-row text-xs align-middle"
                >
                  <span
                    class="size-7 flex justify-center items-center shrink-0 bg-[#2563eb] font-medium text-gray-100 rounded-full"
                  >
                    2
                  </span>
                  <div
                    class="mt-2 w-px h-full md:mt-0 md:ms-2 md:w-full md:h-px md:flex-1 bg-gray-200 group-last:hidden"
                  ></div>
                </div>
                <div class="grow md:grow-0 md:mt-3 pb-5">
                  <span class="block text-sm font-medium text-gray-800">
                    Saisissez les signataires.
                  </span>
                  <p class="text-sm text-gray-500">
                    Saisissez les signataires qui vont signer votre document.
                  </p>
                </div>
              </li>
              <!-- End Item -->

              <!-- Item -->
              <li
                class="md:shrink md:basis-0 flex-1 group flex gap-x-2 md:block"
              >
                <div
                  class="min-w-7 min-h-7 flex flex-col items-center md:w-full md:inline-flex md:flex-wrap md:flex-row text-xs align-middle"
                >
                  <span
                    class="size-7 flex justify-center items-center shrink-0 bg-[#2563eb] font-medium text-gray-100 rounded-full"
                  >
                    3
                  </span>
                  <div
                    class="mt-2 w-px h-full md:mt-0 md:ms-2 md:w-full md:h-px md:flex-1 bg-gray-200 group-last:hidden"
                  ></div>
                </div>
                <div class="grow md:grow-0 md:mt-3 pb-5">
                  <span class="block text-sm font-medium text-gray-800">
                    Positionnez les signatures
                  </span>
                  <p class="text-sm text-gray-500">
                    Positionnez les signatures à l'endroit souhaité .
                  </p>
                </div>
              </li>
              <li
                class="md:shrink md:basis-0 flex-1 group flex gap-x-2 md:block"
              >
                <div
                  class="min-w-7 min-h-7 flex flex-col items-center md:w-full md:inline-flex md:flex-wrap md:flex-row text-xs align-middle"
                >
                  <span
                    class="size-7 flex justify-center items-center shrink-0 bg-gray-100 font-medium text-gray-800 rounded-full"
                  >
                    4
                  </span>
                  <div
                    class="mt-2 w-px h-full md:mt-0 md:ms-2 md:w-full md:h-px md:flex-1 bg-gray-200 group-last:hidden"
                  ></div>
                </div>
                <div class="grow md:grow-0 md:mt-3 pb-5">
                  <span class="block text-sm font-medium text-gray-800">
                    Demandez une signature
                  </span>
                  <p class="text-sm text-gray-500">
                    Envoyez votre demande de signature
                  </p>
                </div>
              </li>
              <!-- End Item -->
            </ul>
          </div>
          <div class="block">
            <div class="relative w-full flex flex-col">
              <pdfview
                :signataires="signataires"
                :documents="pdfDocuments"
                @signature-positions="handleSignaturePositions"
              />
              <div class="flex items-center justify-end">
                <div
                  class="flex items-center justify-end w-full md:w-1/3 bg-gray-100 border border-2 rounded-lg p-2"
                >
                  <label for="confirmation" class="mx-2 text-sm md:text-base">
                    Je confirme que les informations sont correctes.
                  </label>
                  <input
                    type="checkbox"
                    id="confirmation"
                    class="mx-2 shrink-0 mt-0.5 border border-black rounded text-blue-600 focus:ring-blue-500 disabled:opacity-50 disabled:pointer-events-none"
                    v-model="confirmation"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div v-if="currentStep === 3">
        <div class="flex flex-col justify-center">
          <div class="w-full my-8">
            <ul class="relative flex flex-col md:flex-row gap-2 my-4 mx-8">
              <!-- Item -->
              <li
                class="md:shrink md:basis-0 flex-1 group flex gap-x-2 md:block"
              >
                <div
                  class="min-w-7 min-h-7 flex flex-col items-center md:w-full md:inline-flex md:flex-wrap md:flex-row text-xs align-middle"
                >
                  <span
                    class="size-7 flex justify-center items-center shrink-0 bg-[#2563eb] font-medium text-gray-100 rounded-full"
                  >
                    1
                  </span>
                  <div
                    class="mt-2 w-px h-full md:mt-0 md:ms-2 md:w-full md:h-px md:flex-1 bg-gray-200 group-last:hidden"
                  ></div>
                </div>
                <div class="grow md:grow-0 md:mt-3 pb-5">
                  <span class="block text-sm font-medium text-gray-800">
                    Chargez des documents
                  </span>
                  <p class="text-sm text-gray-500">
                    Chargez vos documents PDF à faire signer
                  </p>
                </div>
              </li>
              <!-- End Item -->

              <!-- Item -->
              <li
                class="md:shrink md:basis-0 flex-1 group flex gap-x-2 md:block"
              >
                <div
                  class="min-w-7 min-h-7 flex flex-col items-center md:w-full md:inline-flex md:flex-wrap md:flex-row text-xs align-middle"
                >
                  <span
                    class="size-7 flex justify-center items-center shrink-0 bg-[#2563eb] font-medium text-gray-100 rounded-full"
                  >
                    2
                  </span>
                  <div
                    class="mt-2 w-px h-full md:mt-0 md:ms-2 md:w-full md:h-px md:flex-1 bg-gray-200 group-last:hidden"
                  ></div>
                </div>
                <div class="grow md:grow-0 md:mt-3 pb-5">
                  <span class="block text-sm font-medium text-gray-800">
                    Saisissez les signataires.
                  </span>
                  <p class="text-sm text-gray-500">
                    Saisissez les signataires qui vont signer votre document.
                  </p>
                </div>
              </li>
              <!-- End Item -->

              <!-- Item -->
              <li
                class="md:shrink md:basis-0 flex-1 group flex gap-x-2 md:block"
              >
                <div
                  class="min-w-7 min-h-7 flex flex-col items-center md:w-full md:inline-flex md:flex-wrap md:flex-row text-xs align-middle"
                >
                  <span
                    class="size-7 flex justify-center items-center shrink-0 bg-[#2563eb] font-medium text-gray-100 rounded-full"
                  >
                    3
                  </span>
                  <div
                    class="mt-2 w-px h-full md:mt-0 md:ms-2 md:w-full md:h-px md:flex-1 bg-gray-200 group-last:hidden"
                  ></div>
                </div>
                <div class="grow md:grow-0 md:mt-3 pb-5">
                  <span class="block text-sm font-medium text-gray-800">
                    Positionnez les signatures
                  </span>
                  <p class="text-sm text-gray-500">
                    Positionnez les signatures à l'endroit souhaité .
                  </p>
                </div>
              </li>
              <li
                class="md:shrink md:basis-0 flex-1 group flex gap-x-2 md:block"
              >
                <div
                  class="min-w-7 min-h-7 flex flex-col items-center md:w-full md:inline-flex md:flex-wrap md:flex-row text-xs align-middle"
                >
                  <span
                    class="size-7 flex justify-center items-center shrink-0 bg-[#2563eb] font-medium text-gray-100 rounded-full"
                  >
                    4
                  </span>
                  <div
                    class="mt-2 w-px h-full md:mt-0 md:ms-2 md:w-full md:h-px md:flex-1 bg-gray-200 group-last:hidden"
                  ></div>
                </div>
                <div class="grow md:grow-0 md:mt-3 pb-5">
                  <span class="block text-sm font-medium text-gray-800">
                    Demandez une signature
                  </span>
                  <p class="text-sm text-gray-500">
                    Envoyez votre demande de signature
                  </p>
                </div>
              </li>
              <!-- End Item -->
            </ul>
          </div>
          <div class="block">
            <div class="mx-8">
              <h1 class="text-center text-2xl font-bold">
                Demandez une signature
              </h1>
            </div>
            <div class="mx-8 my-4 flex flex-col justify-center items-center">
              <!-- New design for step 4 - Card layout instead of table -->
              <div class="w-full max-w-4xl space-y-6">
                <div class="bg-white rounded-lg shadow-md p-6">
                  <h2 class="text-xl font-semibold mb-4">Documents à signer</h2>
                  <div class="space-y-4">
                    <div v-for="doc in pdfDocuments" :key="doc.docId" class="border-b pb-4">
                      <p class="font-medium">{{ doc.fileName || 'Document PDF' }}</p>
                    </div>
                  </div>
                </div>

                <div class="bg-white rounded-lg shadow-md p-6">
                  <h2 class="text-xl font-semibold mb-4">Signataires</h2>
                  <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    <div v-for="(signer, index) in signataires" :key="index" class="border rounded-lg p-4">
                      <h3 class="font-medium">{{ signer.prenom }} {{ signer.nom }}</h3>
                      <p class="text-gray-600 text-sm mt-1">{{ signer.email }}</p>
                      <p class="text-gray-600 text-sm">{{ signer.mobile }}</p>
                    </div>
                  </div>
                </div>

                <div class="bg-white rounded-lg shadow-md p-6">
                  <h2 class="text-xl font-semibold mb-4">Options de signature</h2>
                  <div class="space-y-4">
                    <select
                      v-model="signaturetype"
                      class="py-3 px-4 pe-9 block w-full bg-gray-100 border-transparent rounded-lg text-sm focus:border-blue-500 focus:ring-blue-500 disabled:opacity-50 disabled:pointer-events-none"
                    >
                      <option value="" disabled selected>
                        Choisir le type de signature
                      </option>
                      <option value="Simple">Signature Simple</option>
                      <option value="Digigo">Signature DigiGo</option>
                    </select>
                  </div>
                </div>

                <button
                  @click="goToSuiviDocument"
                  :disabled="!signaturetype"
                  class="py-3 px-6 w-full md:w-auto inline-flex justify-center items-center gap-x-2 text-sm font-medium rounded-lg border border-transparent bg-[#2563eb] text-white hover:bg-blue-700 focus:outline-none focus:bg-blue-700 disabled:opacity-50 disabled:pointer-events-none"
                >
                  Envoyer la demande de signature
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="flex flex-col sm:flex-row justify-between mx-8 my-4 gap-4">
      <button
        class="py-3 px-4 inline-flex items-center justify-center gap-x-2 text-sm font-medium rounded-lg border border-gray-200 bg-white text-gray-800 shadow-sm hover:bg-gray-50 focus:outline-none focus:bg-gray-50 disabled:opacity-50 disabled:pointer-events-none"
        @click="prevStep"
        :disabled="isprevStepDisabled"
      >
        <svg
          class="shrink-0 size-4"
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <path d="M19 12H5"></path>
          <path d="m12 19-7-7 7-7"></path>
        </svg>
        Etape Précédente
      </button>
      <button
        class="py-3 px-4 inline-flex items-center justify-center gap-x-2 text-sm font-medium rounded-lg border border-transparent bg-[#2563eb] text-white hover:bg-blue-700 focus:outline-none focus:bg-blue-700 disabled:opacity-50 disabled:pointer-events-none"
        @click="nextStep"
        :disabled="isNextStepDisabled"
      >
        Etape Suivante
        <svg
          class="shrink-0 size-4"
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <path d="M5 12h14"></path>
          <path d="m12 5 7 7-7 7"></path>
        </svg>
      </button>
    </div>
  </div>
</template>

<script>
import pdfview from "../components/pdfview.vue";
import * as pdfjsLib from "pdfjs-dist/legacy/build/pdf";
import pdfWorker from "pdfjs-dist/legacy/build/pdf.worker?url";
import { useRouter } from "vue-router";
import logoImage from "../assets/Capture_d_écran_2025-04-02_000256-removebg-preview.png";
import { PDFDocument, rgb, scale, StandardFonts } from "pdf-lib";
import { saveAs } from "file-saver";
import instance from "../util/axios.js";

export default {
  name: "DemandeSignature",
  components: {
    pdfview,
  },
  data() {
    return {
      pdfDocuments: [],
      transactionId: '',
      currentStep: 0,
      signaturetype: "",
      fileName: "",
      base64pdf: "",
      signataires: [{ prenom: "", nom: "", email: "", mobile: "" }],
      alerts: [],
      signatures: [],
      confirmation: false,
      positions: [{ pageNumber: 0, x: 57.59, y: 291.37 }],
    };
  },
  computed: {
    isprevStepDisabled() {
      return this.currentStep === 0 || this.currentStep === 3;
    },
    isNextStepDisabled() {
      if (this.currentStep === 0) return false;
      if (this.currentStep === 1) return !this.isSignatairesValid;
      if (this.currentStep === 2) return this.signatures.length === 0 || !this.confirmation;
      return false;
    },
    isSignatairesValid() {
      return this.signataires.every(s => s.prenom && s.nom && s.email);
    },
  },
  methods: {
    addAlert(type, message, title = '') {
      const id = Date.now();
      this.alerts.push({ id, type, message, title });
      setTimeout(() => this.removeAlert(id), 1000);
    },
    removeAlert(id) {
      this.alerts = this.alerts.filter(alert => alert.id !== id);
    },
    nextStep() {
      if (this.currentStep < 3) this.currentStep++;
    },
    prevStep() {
      if (this.currentStep > 0) this.currentStep--;
    },
    addRow() {
      this.signataires.push({ prenom: "", nom: "", email: "", mobile: "" });
    },
    removeRow(index) {
      if (this.signataires.length > 1) this.signataires.splice(index, 1);
    },
    async handlepdf(event) {
      try {
        const files = event.target.files;
        if (!files.length) return;

        const pdfPromises = Array.from(files)
          .filter(file => file.type === "application/pdf")
          .map(file => new Promise(resolve => {
            const reader = new FileReader();
            reader.onload = e => resolve({
              fileName: file.name,
              fileExtension: "pdf",
              fileBase64: e.target.result.split(",")[1],
              withQRSecure: false,
              qrPositionX: 0,
              qrPositionY: 0,
              qrPage: 0,
            });
            reader.readAsDataURL(file);
          }));

        const pdfsArray = await Promise.all(pdfPromises);
        const response = await instance.post("/api/Transaction/pdfs", pdfsArray);
        this.pdfDocuments = response.data.documents.map(doc => ({
          docId: doc.docId,
          docBase64: doc.docBase64,
        }));
        this.transactionId = response.data.transId;
        this.addAlert('success', 'Documents uploaded successfully');
      } catch (error) {
        this.addAlert('error', error.response?.data?.message || 'Failed to upload documents');
      }
    },
    async goToSuiviDocument() {
      try {
        const sigConf = [];
        for (const [docId, signers] of Object.entries(this.signatures)) {
          for (const signer of signers) {
            let existingSigner = sigConf.find(s => s.signer.email === signer.email);
            if (!existingSigner) {
              existingSigner = {
                signer: {
                  firstName: signer.prenom,
                  lastName: signer.nom,
                  email: signer.email,
                  phoneNumber: signer.mobile || "",
                },
                sigType: this.signaturetype,
                sigMode: "ByEmail",
                docsConfigs: [],
                receiveDocument: true,
                redirectionUrl: {
                  succesUrl: "string",
                  failedUrl: "string"
                }
              };
              sigConf.push(existingSigner);
            }
            existingSigner.docsConfigs.push({
              page: signer.page,
              xAxis: signer.pdfX,
              yAxis: signer.pdfY,
              neoDocId: docId
            });
          }
        }

        await instance.post(`/api/Transaction/${this.transactionId}/lunch`, {
          sigConf,
          observers: [],
          lang: "fr",
          parallelSignatures: true,
          message: "Veuillez signer ce document",
          callbackUrl: ""
        }).then(()=>{
          this.addAlert('success', 'Demande Signature request sent successfully');
        });
        
        
        this.$router.push("/home");
      } catch (error) {
        this.addAlert('error', error.response?.data?.message || 'Failed to send signature request');
      }
    },
    handleSignaturePositions(positions) {
      this.signatures = positions;
    }
  }
};
</script>