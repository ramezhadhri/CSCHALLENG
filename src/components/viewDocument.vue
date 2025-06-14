<template>
  <WelcomeNav />
  <div
    class="min-h-screen bg-gradient-to-br from-gray-100 via-white to-gray-200 py-10 px-4 sm:px-6 lg:px-8 flex flex-col items-center"
  >
    <div
      v-if="isLoading"
      class="flex flex-col items-center justify-center text-center h-screen"
    >
      <svg
        class="animate-spin h-10 w-10 text-[#3498DB] mb-4"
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
      <p class="text-lg font-medium text-gray-700">
        Chargement des documents...
      </p>
    </div>
    <div
      v-else-if="error"
      class="flex flex-col items-center justify-center text-center h-screen max-w-lg mx-auto"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
        stroke-width="1.5"
        stroke="currentColor"
        class="size-12 text-red-500 mb-4"
      >
        <path
          stroke-linecap="round"
          stroke-linejoin="round"
          d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126ZM12 15.75h.007v.008H12v-.008Z"
        />
      </svg>
      <p class="text-xl font-semibold text-red-700 mb-2">
        Erreur de chargement initiale
      </p>
      <p class="text-gray-600 bg-red-50 border border-red-200 p-3 rounded-md">
        {{ error }}
      </p>
      <button
        @click="goBack"
        class="mt-6 inline-flex items-center px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#3498DB]"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          stroke-width="1.5"
          stroke="currentColor"
          class="size-5 mr-2"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            d="M10.5 19.5 3 12m0 0 7.5-7.5M3 12h18"
          />
        </svg>
        Retour
      </button>
    </div>
    <div
      v-else-if="documents.length === 0 && !isLoading"
      class="flex flex-col items-center justify-center text-center h-screen max-w-lg mx-auto"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
        stroke-width="1.5"
        stroke="currentColor"
        class="size-12 text-gray-400 mb-4"
      >
        <path
          stroke-linecap="round"
          stroke-linejoin="round"
          d="M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 0 0-9-9Z"
        />
      </svg>
      <p class="text-xl font-semibold text-gray-600 mb-2">Aucun document</p>
      <p class="text-gray-500">
        Aucun document en attente de signature n'a été trouvé pour cette
        demande.
      </p>
      <button
        @click="goBack"
        class="mt-6 inline-flex items-center px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#3498DB]"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          stroke-width="1.5"
          stroke="currentColor"
          class="size-5 mr-2"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            d="M10.5 19.5 3 12m0 0 7.5-7.5M3 12h18"
          />
        </svg>
        Retour
      </button>
    </div>

    <div
      v-else
      class="w-full max-w-6xl bg-white rounded-xl shadow-xl border border-gray-200 p-5"
    >
      <div
        class="flex justify-between items-center mb-4 pb-4 border-b border-gray-200 gap-4"
      >
        <div class="flex-grow text-center">
          <h2 class="text-xl font-semibold text-gray-800">
            Veuillez consulter et signer les documents
          </h2>
           <h2 class="text-md font-semibold text-gray-600">
           Demande de signature Type :{{TransType}}
          </h2>
          <p v-if="originalDocumentCount > 0" class="text-sm text-gray-500">
            Document {{ displayedDocumentNumber }} sur
            {{ originalDocumentCount }}
          </p>
          <p v-else class="text-sm text-gray-500">Aucun document à afficher</p>
        </div>
        <div class="w-10"></div>
      </div>

      <div
        v-if="pdfLoadingErrors.length > 0 && !isLoading"
        class="mb-4 bg-red-100 border-l-4 border-red-500 text-red-700 p-4"
        role="alert"
      >
        <p class="font-bold">Erreurs lors du chargement des données PDF:</p>
        <ul class="list-disc list-inside mt-1 text-sm">
          <li
            v-for="(err, index) in pdfLoadingErrors"
            :key="`loadErr-${index}`"
          >
            {{ err.pdfId }}: {{ err.message }}
          </li>
        </ul>
      </div>

      <div
        v-show="shouldShowCanvas"
        class="relative flex justify-center bg-white mt-2 border border-gray-200 rounded-lg"
      >
        <canvas
          ref="pdfCanvas"
          class="shadow-md border border-gray-400 block max-w-full"
          :class="{ 'opacity-50': currentDocument?.isRendering }"
          id="pdf-canvas-main"
        >
          Votre navigateur ne supporte pas l'élément Canvas.
        </canvas>
        <div
          v-if="currentDocument?.isRendering"
          class="absolute inset-0 bg-gray-300 bg-opacity-50 flex items-center justify-center z-10 pointer-events-none"
        >
          <span class="text-blue-700 font-medium bg-white p-2 rounded shadow"
            >Rendu en cours...</span
          >
        </div>
      </div>
      <div
        v-if="!shouldShowCanvas && !isLoading && documents.length > 0 && !showDigigoModal"
        class="text-center text-gray-500 py-10 border border-dashed rounded-lg mt-2"
      >
        <p v-if="currentDocument?.loadingError">
          Erreur lors du chargement de ce document.
        </p>
        <p v-else-if="isLoadingDocument">Chargement du document...</p>
        <p v-else>Veuillez sélectionner un document.</p>
      </div>

      <div
        v-if="currentDocument && !showDigigoModal"
        class="bg-gray-50 p-4 rounded-lg border border-gray-200 shadow-sm mt-4"
      >
        <h3
          class="text-lg font-medium text-gray-800 mb-3 flex justify-between items-center"
        >
          <span
            v-if="currentDocument.loadingError"
            class="text-xs font-semibold text-red-600 bg-red-100 px-2 py-0.5 rounded"
            :title="currentDocument.loadingError"
          >
            Erreur Chargement/Rendu
          </span>
          <span
            v-else-if="currentDocument.isLoading"
            class="text-xs font-medium text-blue-600 bg-blue-100 px-2 py-0.5 rounded"
          >
            Chargement...
          </span>
          <span
            v-else-if="currentDocument.isRendering"
            class="text-xs font-medium text-blue-600 bg-blue-100 px-2 py-0.5 rounded"
          >
            Rendu Page {{ currentPageBeingRendered }}...
          </span>
        </h3>
        <div
          v-if="currentDocument.loadingError && !currentDocument.pdfDoc"
          class="my-2 bg-orange-100 border border-orange-300 text-orange-800 p-3 rounded-md text-sm text-center"
        >
          Impossible d'afficher ce document : {{ currentDocument.loadingError }}
        </div>
        <template
          v-if="currentDocument.pdfDoc && !currentDocument.loadingError"
        >
          <div
            class="flex items-center justify-center p-2 border-y border-gray-200 bg-gray-100"
          >
            <button
              @click="prevPage"
              :disabled="!canGoPrevPage"
              class="p-1 rounded-md disabled:opacity-40 disabled:cursor-not-allowed text-gray-600 hover:bg-gray-200 transition duration-150"
              aria-label="Page précédente"
            >
              <svg
                class="w-5 h-5"
                aria-hidden="true"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
              >
                <path
                  stroke="currentColor"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="m15 19-7-7 7-7"
                />
              </svg>
            </button>
            <span class="text-sm text-gray-700 mx-3">
              Page
              <span class="font-semibold text-gray-900">{{
                currentDocument.currentPage
              }}</span>
              /
              <span class="font-semibold text-gray-900">{{
                currentDocument.totalPages
              }}</span>
            </span>
            <button
              @click="nextPage"
              :disabled="!canGoNextPage"
              class="p-1 rounded-md disabled:opacity-40 disabled:cursor-not-allowed text-gray-600 hover:bg-gray-200 transition duration-150"
              aria-label="Page suivante"
            >
              <svg
                class="w-5 h-5"
                aria-hidden="true"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
              >
                <path
                  stroke="currentColor"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="m9 5 7 7-7 7"
                />
              </svg>
            </button>
          </div>
        </template>
        <div
          v-if="currentDocumentIndex === documents.length - 1"
          class="mt-4 pt-4 border-t border-gray-200"
        >
          <div
            class="flex flex-col sm:flex-row justify-center items-center gap-4"
          >
            <button
              @click="showRejectionModalForCurrentDoc"
              :disabled="!canPerformAction"
              class="w-full sm:w-auto inline-flex justify-center py-2 px-6 bg-red-600 text-white rounded-md shadow-sm hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 transition duration-150 text-base font-medium disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke-width="1.5"
                stroke="currentColor"
                class="size-5 mr-2"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="M6 18 18 6M6 6l12 12"
                />
              </svg>
              Rejeter Transaction
            </button>
            <button
              @click="startSigningProcess"
              :disabled="!canPerformAction"
              class="w-full sm:w-auto inline-flex justify-center py-2 px-6 bg-[#3498DB] text-white rounded-md shadow-sm hover:bg-[#2980B9] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#3498DB] transition duration-150 text-base font-medium disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke-width="1.5"
                stroke="currentColor"
                class="size-5 mr-2"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0 1 15.75 21H5.25A2.25 2.25 0 0 1 3 18.75V8.25A2.25 2.25 0 0 1 5.25 6H10"
                />
              </svg>
              Signer Transaction
            </button>
          </div>
        </div>
      </div>

      <div
        v-if="originalDocumentCount > 1 && !showDigigoModal"
        class="mt-6 flex justify-between items-center px-1"
      >
        <button
          @click="prevDocument"
          :disabled="!canGoPrevDoc"
          class="inline-flex items-center px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#3498DB] disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="currentColor"
            class="size-5 mr-2"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M15.75 19.5 8.25 12l7.5-7.5"
            />
          </svg>
          Précédent
        </button>
        <button
          @click="nextDocument"
          :disabled="!canGoNextDoc"
          class="inline-flex items-center px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#3498DB] disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Suivant
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="currentColor"
            class="size-5 ml-2"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="m8.25 4.5 7.5 7.5-7.5 7.5"
            />
          </svg>
        </button>
      </div>

      <div
        v-if="showPinModal"
        class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
        @click.self="cancelAction"
      >
        <div
          class="bg-blue-50 border border-blue-200 rounded-lg p-6 shadow-md max-w-md w-full"
        >
          <h3 class="text-lg font-semibold text-center text-blue-800 mb-1">
            Étape 2: Valider la Signature
          </h3>
          
          <p class="text-sm text-center text-gray-600 mb-4">
            Veuillez entrer le code OTP reçu dans votre email.
          </p>
          <div
            v-if="actionError"
            class="mb-4 bg-red-100 border border-red-300 text-red-800 p-2 rounded-md text-sm text-center break-words"
          >
            {{ actionError }}
          </div>
          <div class="flex gap-x-3 justify-center mb-4">
            <input
              v-for="(input, index) in pinValues"
              :key="`pin-${index}`"
              v-model="pinValues[index]"
              type="text"
              inputmode="numeric"
              pattern="[0-9]*"
              class="block w-12 h-12 text-center border border-gray-300 rounded-md text-lg font-medium focus:border-[#3498DB] focus:ring-1 focus:ring-[#3498DB] disabled:opacity-50 disabled:pointer-events-none"
              :autofocus="index === 0"
              maxlength="1"
              @input="handlePinInput($event, index)"
              @keydown.backspace="handlePinBackspace($event, index)"
              ref="pinInputs"
              :disabled="isSubmitting"
            />
          </div>

          <div class="text-center mb-4">
            <button
              @click="resendOtp"
              :disabled="isSubmitting || isResendingOtp"
              class="text-xs font-medium text-[#3498DB] hover:text-[#2980B9] hover:underline disabled:opacity-60 disabled:cursor-not-allowed"
            >
              <svg
                v-if="isResendingOtp"
                class="animate-spin inline mr-1 h-3 w-3 text-[#3498DB]"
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
              {{ isResendingOtp ? "Renvoi en cours..." : "Renvoyer le code ?" }}
            </button>
          </div>

          <div class="flex flex-col sm:flex-row gap-3 justify-center">
            <button
              @click="submitSignatureWithOtp" @keydown.enter.prevent="submitSignatureWithOtp"
              :disabled="!isPinComplete || isSubmitting || isResendingOtp"
              class="w-full sm:w-auto inline-flex justify-center items-center py-2 px-6 bg-[#2ECC71] text-white rounded-md shadow-sm hover:bg-[#27ae60] disabled:opacity-60 transition duration-150 text-base font-medium"
            >
              <svg
                v-if="isSubmitting"
                class="animate-spin -ml-1 mr-2 h-5 w-5 text-white"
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
              {{ isSubmitting ? "Validation..." : "Valider & Signer" }}
            </button>
            <button
              @click="cancelAction"
              :disabled="isSubmitting || isResendingOtp"
              class="w-full sm:w-auto inline-flex justify-center py-2 px-4 bg-white text-gray-700 border border-gray-300 rounded-md shadow-sm hover:bg-gray-50 transition duration-150 text-base font-medium"
            >
              Annuler
            </button>
          </div>
        </div>
      </div>

      <div
        v-if="showSignatureSelection"
        class="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center p-4 z-40"
        @click.self="cancelAction"
      >
        <div
          class="bg-white rounded-lg p-5 sm:p-8 shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto"
        >
          <h2 class="text-xl font-bold text-center text-gray-800 mb-5">
            Étape 1: Choisissez votre Signature
          </h2>

          <div v-if="isLoadingSignatures" class="text-center p-6">
            <svg
              class="animate-spin h-8 w-8 text-[#3498DB] mx-auto mb-3"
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
            Chargement signatures...
          </div>
          <div
            v-else-if="signatureError"
            class="text-center p-4 bg-red-100 text-red-700 rounded border border-red-300"
          >
            {{ signatureError }}
          </div>

          <div v-else-if="userSignatures.length > 0" class="mb-6">
            <h3 class="text-lg font-semibold text-gray-700 mb-3">
              Sélectionnez une signature :
            </h3>
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              <div
                v-for="signature in userSignatures"
                :key="signature?.id || 'missing-id-' + Math.random()"
                @click="selectSignature(signature.id)"
                :class="[
                  'border-2 rounded-lg p-2 cursor-pointer aspect-video flex items-center justify-center transition-all duration-150 relative group',
                  selectedSignatureId === signature.id
                    ? 'border-blue-500 ring-2 ring-blue-300 bg-blue-50'
                    : 'border-gray-300 hover:border-gray-400 hover:bg-gray-50',
                ]"
              >
                <img
                  :src="formatSignatureDataUrl(signature)"
                  alt="Signature"
                  class="h-full w-full object-contain pointer-events-none"
                />
                <div
                  v-if="selectedSignatureId === signature.id"
                  class="absolute -top-2 -right-2 h-5 w-5 bg-blue-600 rounded-full text-white flex items-center justify-center"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    class="size-3"
                  >
                    <path
                      fill-rule="evenodd"
                      d="M16.704 4.153a.75.75 0 0 1 .143 1.052l-8 10.5a.75.75 0 0 1-1.127.075l-4.5-4.5a.75.75 0 0 1 1.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 0 1 1.05-.143Z"
                      clip-rule="evenodd"
                    />
                  </svg>
                </div>
                <button
                  @click.stop="removeUserSignature(signature.id)"
                  title="Supprimer cette signature"
                  class="absolute -left-2 -top-2 h-5 w-5 bg-red-500 rounded-full text-white items-center justify-center z-20 hover:bg-red-700 transition-all duration-150 opacity-0 group-hover:opacity-100 flex"
                  :disabled="isSubmitting"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke-width="2"
                    stroke="currentColor"
                    class="size-3"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      d="M6 18 18 6M6 6l12 12"
                    />
                  </svg>
                </button>
              </div>
            </div>
          </div>
          <div v-else class="text-center p-4 text-gray-500 mb-4">
            Aucune signature enregistrée. Veuillez en ajouter une.
          </div>

          <div
            v-if="
              !showDrawingPadWithinModal &&
              userSignatures.length < SIGNATURE_LIMIT
            "
          >
            <hr class="my-6" />
            <h3 class="text-lg font-semibold text-gray-700 mb-3 text-center">
              Ajouter une nouvelle signature ({{ userSignatures.length }}/{{
                SIGNATURE_LIMIT
              }})
            </h3>
            <div
              class="flex items-center justify-center w-full flex-col sm:flex-row gap-4"
            >
              <button
                @click="activateDrawingPadWithinModal"
                :disabled="isSubmitting"
                class="flex-1 w-full sm:w-auto flex flex-col items-center justify-center min-h-[8rem] border-2 border-blue-400 border-dashed rounded-lg cursor-pointer bg-blue-50 hover:bg-blue-100 transition-colors duration-150 text-blue-700 p-3 text-center disabled:opacity-50"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke-width="1.5"
                  stroke="currentColor"
                  class="size-8 mb-2"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0 1 15.75 21H5.25A2.25 2.25 0 0 1 3 18.75V8.25A2.25 2.25 0 0 1 5.25 6H10"
                  />
                </svg>
                <p class="text-sm font-semibold">Dessiner</p>
              </button>
              <label
                :for="isSubmitting ? '' : 'dropzone-file-modal'"
                :class="[
                  'flex-1 w-full sm:w-auto flex flex-col items-center justify-center min-h-[8rem] border-2 border-gray-300 border-dashed rounded-lg p-3 text-center transition-colors duration-150',
                  isSubmitting
                    ? 'opacity-50 cursor-not-allowed bg-gray-100'
                    : 'cursor-pointer bg-gray-50 hover:bg-gray-100',
                ]"
              >
                <div
                  class="flex flex-col items-center justify-center text-center"
                >
                  <svg
                    class="w-8 h-8 mb-2 text-gray-500"
                    aria-hidden="true"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 20 16"
                  >
                    <path
                      stroke="currentColor"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M13 13h3a3 3 0 0 0 0-6h-.025A5.56 5.56 0 0 0 16 6.5 5.5 5.5 0 0 0 5.207 5.021C5.137 5.017 5.071 5 5 5a4 4 0 0 0 0 8h2.167M10 15V6m0 0L8 8m2-2 2 2"
                    />
                  </svg>
                  <p class="text-sm font-semibold text-gray-600">Télécharger</p>
                  <p class="text-xs text-gray-500">PNG, JPG, SVG</p>
                </div>
                <input
                  id="dropzone-file-modal"
                  type="file"
                  class="hidden"
                  accept=".png,.jpg,.jpeg,.svg"
                  @change="handleFileUploadWithinModal"
                  :disabled="isSubmitting"
                />
              </label>
            </div>
          </div>
          <div
            v-else-if="userSignatures.length >= SIGNATURE_LIMIT"
            class="text-center text-sm text-gray-500 mt-4"
          >
            Nombre maximum de signatures atteint.
          </div>

          <div v-if="showDrawingPadWithinModal" class="mt-4">
            <hr class="my-4" />
            <h3 class="text-md font-semibold mb-2 text-center text-gray-700">
              Dessinez votre signature :
            </h3>
            <canvas
              ref="signaturePadCanvasModal"
              class="border border-gray-400 rounded-md bg-white w-full mx-auto block shadow-inner touch-none"
            ></canvas>
            <div class="flex justify-center flex-wrap gap-2 sm:gap-3 mt-3">
              <button
                @click="clearSignaturePadWithinModal"
                :disabled="isSubmitting"
                class="px-3 py-1.5 text-sm bg-gray-200 hover:bg-gray-300 rounded shadow disabled:opacity-50"
              >
                Effacer
              </button>
              <button
                @click="saveDrawnSignatureWithinModal"
                :disabled="isDrawingPadEmptyModal || isSubmitting"
                class="px-3 py-1.5 text-sm bg-blue-600 hover:bg-blue-700 text-white rounded shadow disabled:opacity-50"
              >
                Enregistrer
              </button>
              <button
                @click="cancelDrawingWithinModal"
                :disabled="isSubmitting"
                class="px-3 py-1.5 text-sm bg-red-500 hover:bg-red-600 text-white rounded shadow disabled:opacity-50"
              >
                Annuler Dessin
              </button>
            </div>
          </div>

          <div class="mt-8 flex justify-end gap-3 border-t pt-5">
            <button
              @click="cancelAction"
              :disabled="isSubmitting"
              class="px-4 py-2 text-sm bg-gray-300 hover:bg-gray-400 rounded shadow transition-colors duration-150 disabled:opacity-50"
            >
              Annuler
            </button>
            <button
              @click="confirmSignatureSelection"
              :disabled="
                !selectedSignatureId || isLoadingSignatures || isSubmitting
              "
              class="px-5 py-2 text-sm bg-green-600 hover:bg-green-700 text-white rounded shadow disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-150"
            >
              Continuer
            </button>
          </div>
        </div>
      </div>

      <div
        v-if="showRejectionModal"
        class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
        @click.self="cancelAction"
      >
        <div
          class="bg-red-50 border border-red-200 rounded-lg p-6 shadow-md max-w-md w-full"
        >
          <h3 class="text-lg font-semibold text-center text-red-800 mb-4">
            Raison du Rejet
          </h3>
          <p class="text-sm text-center text-gray-600 mb-4">
           vous pouvez ajouter la raison de rejeter ces documents .
          </p>
          <div
            v-if="actionError"
            class="mb-4 bg-red-100 border border-red-300 text-red-800 p-2 rounded-md text-sm text-center"
          >
            {{ actionError }}
          </div>
          <div>
            <label for="rejection-comment" class="sr-only">Commentaire</label>
            <textarea
              id="rejection-comment"
              v-model="rejectionComment"
              rows="3"
              class="block w-full border border-gray-300 rounded-md shadow-sm sm:text-sm p-2 focus:ring-[#3498DB] focus:border-[#3498DB] disabled:bg-gray-100"
              placeholder="Ajouter un commentaire expliquant le rejet..."
              :disabled="isSubmitting"
            ></textarea>
          </div>
          <div class="flex flex-col sm:flex-row gap-3 justify-center mt-4">
            <button
              @click="submitRejection"
              :disabled="!rejectionComment.trim() || isSubmitting"
              class="w-full sm:w-auto inline-flex justify-center items-center py-2 px-6 bg-red-600 text-white rounded-md shadow-sm hover:bg-red-700 disabled:opacity-60 transition duration-150 text-base font-medium"
            >
              <svg
                v-if="isSubmitting"
                class="animate-spin -ml-1 mr-2 h-5 w-5 text-white"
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
              {{ isSubmitting ? "Envoi..." : "Envoyer Rejet Transaction" }}
            </button>
            <button
              @click="cancelAction"
              :disabled="isSubmitting"
              class="w-full sm:w-auto inline-flex justify-center py-2 px-4 bg-white text-gray-700 border border-gray-300 rounded-md shadow-sm hover:bg-gray-50 transition duration-150 text-base font-medium"
            >
              Annuler
            </button>
          </div>
        </div>
      </div>

      <div
        v-if="showDigigoModal"
        class="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center p-4 z-45"
        @click.self="cancelDigigoModal"
      >
        <div
          class="max-w-lg w-full bg-white p-6 sm:p-8 lg:p-10 rounded-xl shadow-xl space-y-6 border border-gray-200 transform transition-all"
          :class="showDigigoModal ? 'scale-100 opacity-100' : 'scale-95 opacity-0'"
        >
          <div class="text-center">
            <h2 class="text-xl sm:text-2xl font-bold text-gray-800">
              Validation Compte DigiGo
            </h2>
          </div>

          <div class="flex flex-col items-center text-center space-y-3">
            <img :src="DigigoLOGO" alt="Logo DiGIGO" class="w-32 h-auto" />
            <p class="text-sm text-gray-600 max-w-md" v-if="!digigoIsLinked && !digigoInitialCheckLoading">
              Cette transaction requiert une validation DigiGo. Veuillez lier votre compte NeoSign à votre identité numérique DigiGo.
            </p>
             <p class="text-sm text-gray-600 max-w-md" v-if="digigoIsLinked && !digigoInitialCheckLoading">
              Votre compte DigiGo est prêt pour la validation.
            </p>
          </div>

          <div
            v-if="digigoStatusMessage && !digigoInitialCheckLoading"
            :class="[
              'p-3 rounded-md text-center text-sm font-medium shadow-sm break-words',
              digigoStatusType === 'success'
                ? 'bg-green-50 border border-green-200 text-green-800'
                : digigoStatusType === 'error'
                ? 'bg-red-50 border border-red-200 text-red-800'
                : 'bg-blue-50 border border-blue-200 text-blue-800',
            ]"
          >
            {{ digigoStatusMessage }}
          </div>

          <div v-if="digigoInitialCheckLoading" class="text-center py-4">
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

          <div v-if="digigoIsLinked && !digigoInitialCheckLoading" class="space-y-4 text-center pt-4">
            <p class="text-base text-gray-700">
              Votre compte NeoSign est actuellement lié à:
            </p>
            <p class="text-lg font-semibold text-green-700 bg-green-50 p-3 rounded-md border border-green-200">
              {{ digigoLinkedEmail }}
            </p>
            <button
              @click="confirmUnlinkDigigoInModal"
              :disabled="digigoIsLoading"
              class="w-full sm:w-auto mx-auto flex justify-center items-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 transition duration-150 ease-in-out disabled:opacity-60 disabled:cursor-not-allowed"
            >
              <svg
                v-if="digigoIsLoading"
                class="animate-spin -ml-1 mr-2 h-4 w-4 text-white"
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
              <span v-if="digigoIsLoading">Déliaison...</span>
              <span v-else>Délier ce compte</span>
            </button>
          </div>

          <form v-if="!digigoIsLinked && !digigoInitialCheckLoading" @submit.prevent="linkDigigoAccountInModal" class="space-y-4 pt-4">
            <div>
              <label
                for="digigo-email-modal"
                class="block text-sm font-medium text-gray-700 mb-1"
              >E-mail du compte DigiGo à lier</label>
              <input
                id="digigo-email-modal"
                type="email"
                required
                v-model.trim="digigoInputEmail"
                class="form-input w-full py-2 px-3 border border-gray-300 rounded-md text-sm shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-offset-1 focus:ring-[#3498DB] focus:border-[#3498DB] disabled:bg-gray-100"
                placeholder="exemple@digigo.tn"
                :disabled="digigoIsLoading"
              />
            </div>
            <div>
              <button
                type="submit"
                class="w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white focus:outline-none focus:ring-2 focus:ring-offset-2 transition duration-150 ease-in-out disabled:opacity-60"
                :class="'bg-[#3498DB] hover:bg-[#2980B9] focus:ring-[#3498DB]'"
                :disabled="digigoIsLoading || !digigoInputEmail"
              >
                <svg
                    v-if="digigoIsLoading && !digigoInitialCheckLoading"
                    class="animate-spin -ml-1 mr-2 h-5 w-5 text-white"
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
                <span v-if="digigoIsLoading && !digigoInitialCheckLoading">Liaison en cours...</span>
                <span v-else>Confirmer et Lier</span>
              </button>
            </div>
          </form>

          <div class="mt-6 flex flex-col sm:flex-row justify-center gap-3 pt-4 border-t border-gray-200">
            <button
              @click="cancelDigigoModal"
              :disabled="digigoInitialCheckLoading || digigoIsLoading"
              class="w-full sm:w-auto inline-flex justify-center py-2 px-4 bg-gray-200 text-gray-700 border border-gray-300 rounded-md shadow-sm hover:bg-gray-300 transition duration-150 text-base font-medium"
            >
              Retour
            </button>
            <button
              @click="proceedFromDigigoModalToOtp" @keydown.enter.prevent="proceedFromDigigoModalToOtp"
              :disabled="!digigoIsLinked || digigoInitialCheckLoading || digigoIsLoading"
              class="w-full sm:w-auto inline-flex justify-center items-center py-2 px-6 bg-green-600 text-white rounded-md shadow-sm hover:bg-green-700 disabled:opacity-60 transition duration-150 text-base font-medium"
            >
             <svg
                v-if="digigoIsLoading && digigoIsLinked"
                class="animate-spin -ml-1 mr-2 h-5 w-5 text-white"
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
              <span v-if="digigoIsLoading && digigoIsLinked">Demande OTP...</span>
              <span v-else>Continuer vers OTP</span>
            </button>
          </div>
        </div>
      </div>


    </div>
  </div>
</template>

<script>
import axios from "../util/axios.js";
import { markRaw, nextTick } from "vue";
import * as pdfjsLib from "pdfjs-dist/legacy/build/pdf";
import pdfWorker from "pdfjs-dist/legacy/build/pdf.worker?url";
import WelcomeNav from "./welcomeNav.vue";
import SignaturePad from "signature_pad";
import { useRouter } from "vue-router";
import DigigoLOGO from "../assets/digigilogo.png";

if (typeof window !== "undefined" && !window.pdfjsWorkerInitialized) {
  try {
    pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorker;
    window.pdfjsWorkerInitialized = true;
  } catch (e) {
    
  }
}

const SIGNATURE_LIMIT = 3;
const DIGIGO_API_BASE_URL = "protected-resource/Digigo";

export default {
  name: "SignerDemandeSingleFile",
  components: { WelcomeNav },
  data() {
    return {
      TransType: null,
      isLoading: true,
      error: null,
      isLoadingDocument: false,
      isRenderingPage: false,
      isSubmitting: false,
      isResendingOtp: false,
      isLoadingSignatures: false,
      signerId: null,
      transactionUuid: null,
      documents: [],
      activePdfDocuments: {},
      pdfLoadingErrors: [],
      originalDocumentCount: 0,
      currentDocumentIndex: -1,
      currentRenderTask: null,
      pdfRenderScale: 0.75,
      currentPageBeingRendered: 0,
      actionError: null,
      signatureError: null,
      showSignatureSelection: false,
      userSignatures: [],
      selectedSignatureId: null,
      SIGNATURE_LIMIT: SIGNATURE_LIMIT,
      showDrawingPadWithinModal: false,
      signaturePadInstanceModal: null,
      isDrawingPadEmptyModal: true,
      showPinModal: false,
      pinValues: Array(4).fill(""),
      showRejectionModal: false,
      rejectionComment: "",
      resizeObserver: null,

      showDigigoModal: false,
      digigoInitialCheckLoading: false,
      digigoIsLinked: false,
      digigoLinkedEmail: '',
      digigoInputEmail: '',
      digigoIsLoading: false,
      digigoStatusMessage: '',
      digigoStatusType: '',
      digigoTypeIdentifier: "DIGIGO",
      DigigoLOGO,
    };
  },
  computed: {
    isActionInProgress() {
      return (
        this.showPinModal ||
        this.showSignatureSelection ||
        this.showRejectionModal ||
        this.isSubmitting ||
        this.isRenderingPage ||
        this.isLoadingDocument ||
        this.isLoadingSignatures ||
        this.isResendingOtp ||
        this.showDigigoModal ||
        this.digigoInitialCheckLoading ||
        this.digigoIsLoading
      );
    },
    currentSelectedDocumentData() {
      if (
        this.currentDocumentIndex >= 0 &&
        this.currentDocumentIndex < this.documents.length
      ) {
        return this.documents[this.currentDocumentIndex];
      }
      return null;
    },
    currentActivePdfDoc() {
      const docData = this.currentSelectedDocumentData;
      return docData ? this.activePdfDocuments[docData.pdfId] : null;
    },
    currentDocument() {
      const docData = this.currentSelectedDocumentData;
      if (!docData || this.showDigigoModal) return null;
      const pdfDoc = this.currentActivePdfDoc;
      const loadingError = this.pdfLoadingErrors.find(
        (err) => err.pdfId === docData.pdfId
      )?.message;
      const isLoadingThisPdfData =
        this.isLoadingDocument && !pdfDoc && !loadingError;
      const currentPage = docData.currentPage || 1;
      return {
        pdfId: docData.pdfId,
        pdfDoc: pdfDoc,
        currentPage: currentPage,
        totalPages: pdfDoc?.numPages || docData.totalPages || 0,
        loadingError: loadingError || null,
        isLoading: isLoadingThisPdfData,
        isRendering:
          this.isRenderingPage && this.currentPageBeingRendered === currentPage,
      };
    },
    displayedDocumentNumber() {
      return this.currentDocumentIndex < 0 ? 0 : this.currentDocumentIndex + 1;
    },
    shouldShowCanvas() {
      return (
        !this.isLoading &&
        this.currentDocument &&
        this.currentDocument.pdfDoc &&
        !this.currentDocument.loadingError &&
        !this.showDigigoModal 
      );
    },
    canGoPrevPage() {
      return this.currentDocument?.currentPage > 1 && !this.isActionInProgress;
    },
    canGoNextPage() {
      return (
        this.currentDocument?.currentPage < this.currentDocument?.totalPages &&
        !this.isActionInProgress
      );
    },
    canGoPrevDoc() {
      return this.currentDocumentIndex > 0 && !this.isActionInProgress;
    },
    canGoNextDoc() {
      return (
        this.currentDocumentIndex < this.documents.length - 1 &&
        !this.isActionInProgress
      );
    },
    canPerformAction() {
      return (
        this.currentDocument?.pdfDoc &&
        !this.currentDocument?.loadingError &&
        !this.isActionInProgress
      );
    },
    isPinComplete() {
      return this.pinValues.every(
        (val) => val.length === 1 && /^\d$/.test(val)
      );
    },
    finalPin() {
      return this.isPinComplete ? this.pinValues.join("") : "";
    },
  },
  async created() {
    this.signerId = this.$route.params.nextSigner;
    this.transactionUuid = this.$route.params.uuid;

    if (!this.signerId || !this.transactionUuid) {
      this.error = !this.signerId
        ? "ID Signataire manquant dans l'URL."
        : "ID Transaction manquant dans l'URL.";
      this.isLoading = false;
      return;
    }
    localStorage.setItem("TransId",this.transactionUuid );
    localStorage.setItem("SignerId",this.signerId );

    await this.fetchDocumentData();

    if (!this.error && this.documents.length > 0) {
      await this.loadAndRenderDocument(0);
    } else if (!this.error && this.documents.length === 0) {
    }
  },
  mounted() {
    this.resizeObserver = new ResizeObserver(
      this.resizeSignaturePadCanvasModal
    );
  },
  beforeUnmount() {
    if (this.resizeObserver) {
      this.resizeObserver.disconnect();
    }
    Object.values(this.activePdfDocuments).forEach((pdfDoc) => {
      if (pdfDoc?.destroy) {
        try {
          pdfDoc.destroy();
        } catch (e) {
        }
      }
    });
    this.activePdfDocuments = {};
    this.cancelCurrentRender();
    if (this.signaturePadInstanceModal) {
      this.signaturePadInstanceModal.off();
      this.signaturePadInstanceModal = null;
    }
  },
  methods: {
    async fetchDocumentData() {
      this.isLoading = true;
      this.error = null;
      this.documents = [];
      this.pdfLoadingErrors = [];
      this.activePdfDocuments = {};
      this.currentDocumentIndex = -1;
      this.originalDocumentCount = 0;

      try {
        const apiUrl = `/protected-resource/Transaction/signer/${this.signerId}/trans/${this.transactionUuid}`;
        const response = await axios.get(apiUrl);
        const { docs, signatureType } = response.data;
        if (Array.isArray(docs) && docs.length > 0) {
            this.originalDocumentCount = docs.length;
            this.documents = docs.map((doc) => ({
            pdfId: doc.pdfId,
            base64Data: doc.base64Data,
            currentPage: 1,
            totalPages: 0,
            }));
            this.TransType = signatureType;
        }
      } catch (err) {
        this.error = `Erreur lors du chargement de la liste des documents: ${
          err.response?.data?.message || err.message || "Erreur inconnue"
        }`;
      } finally {
        this.isLoading = false;
      }
    },

    async loadPdfDocumentData(docIndex) {
      const docData = this.documents[docIndex];
      if (!docData?.pdfId) {
        return null;
      }

      const pdfId = docData.pdfId;
      if (this.activePdfDocuments[pdfId]) return this.activePdfDocuments[pdfId];
      if (
        this.pdfLoadingErrors.some(
          (err) => err.pdfId === pdfId && err.type !== "render"
        )
      ) {
        return null;
      }
      if (!docData.base64Data) {
        this.pdfLoadingErrors.push({
          pdfId,
          type: "load",
          message: "Données Base64 manquantes ou déjà effacées.",
        });
        return null;
      }

      this.isLoadingDocument = true;
      this.clearSpecificError(pdfId, "load");

      try {
        let base64String = docData.base64Data
          .replace(/^data:application\/pdf;base64,/, "")
          .trim();
        if (!base64String)
          throw new Error("Contenu Base64 est vide après nettoyage.");

        const pdfDataBinary = Uint8Array.from(atob(base64String), (c) =>
          c.charCodeAt(0)
        );

        const loadingTask = pdfjsLib.getDocument({ data: pdfDataBinary });
        const pdfDoc = await loadingTask.promise;

        if (!pdfDoc?.numPages || pdfDoc.numPages <= 0)
          throw new Error("PDF chargé est invalide ou contient 0 page.");

        this.activePdfDocuments[pdfId] = markRaw(pdfDoc);
        docData.totalPages = pdfDoc.numPages;
        docData.base64Data = null;
        return pdfDoc;
      } catch (error) {
        const errorMsg = `Erreur chargement PDF: ${
          error.message || "Erreur inconnue"
        }`;
        this.pdfLoadingErrors.push({ pdfId, type: "load", message: errorMsg });
        delete this.activePdfDocuments[pdfId];
        return null;
      } finally {
        this.isLoadingDocument = false;
      }
    },

    async loadAndRenderDocument(docIndex) {
      if (docIndex < 0 || docIndex >= this.documents.length) {
        return;
      }

      if (
        docIndex === this.currentDocumentIndex &&
        this.currentActivePdfDoc &&
        !this.isLoadingDocument
      ) {
        await this.renderCurrentPage();
        return;
      }

      this.cancelCurrentRender();
      this.currentDocumentIndex = docIndex;
      await nextTick();

      const pdfDoc = await this.loadPdfDocumentData(docIndex);

      if (pdfDoc) {
        this.documents[docIndex].currentPage = 1;
        await nextTick();
        await this.renderCurrentPage();
      } else {
        this.clearCanvasContent();
      }
    },

    async renderCurrentPage() {
      await nextTick();
      const doc = this.currentDocument;

      if (!this.shouldShowCanvas || !doc) {
        this.clearCanvasContent();
        return;
      }
      if (this.isRenderingPage) {
        return;
      }

      const pageNumber = doc.currentPage;
      if (pageNumber < 1 || pageNumber > doc.totalPages) {
        return;
      }

      this.isRenderingPage = true;
      this.currentPageBeingRendered = pageNumber;
      let canvas = this.$refs.pdfCanvas;
      let ctx = null;

      if (!canvas || !(canvas instanceof HTMLCanvasElement)) {
        this.isRenderingPage = false;
        this.currentPageBeingRendered = 0;
        return;
      }

      try {
        ctx = canvas.getContext("2d");
        if (!ctx) {
          throw new Error(
            "Échec de l'obtention du contexte 2D pour le canvas."
          );
        }

        const page = await doc.pdfDoc.getPage(pageNumber);
        const viewport = page.getViewport({ scale: this.pdfRenderScale });

        const outputScale = window.devicePixelRatio || 1;
        canvas.width = Math.floor(viewport.width * outputScale);
        canvas.height = Math.floor(viewport.height * outputScale);
        canvas.style.width = `${Math.floor(viewport.width)}px`;
        canvas.style.height = `${Math.floor(viewport.height)}px`;

        const transform =
          outputScale !== 1 ? [outputScale, 0, 0, outputScale, 0, 0] : null;

        ctx.clearRect(0, 0, canvas.width, canvas.height);

        const renderContext = {
          canvasContext: ctx,
          viewport: viewport,
          transform: transform,
        };
        const renderTask = page.render(renderContext);
        this.currentRenderTask = renderTask;
        await renderTask.promise;
        this.currentRenderTask = null;
        this.clearSpecificError(doc.pdfId, "render");
      } catch (error) {
        if (error?.name !== "RenderingCancelledException") {
          const errorMsg = `Erreur rendu Page: ${
            error.message || "Erreur inconnue"
          }`;
          this.pdfLoadingErrors.push({
            pdfId: doc.pdfId,
            type: "render",
            message: errorMsg,
          });
          if (this.currentDocument) {
            this.currentDocument.loadingError =
              this.currentDocument.loadingError || errorMsg;
          }
        } else {
        }
        this.currentRenderTask = null;
        this.clearCanvasContent();
      } finally {
        this.isRenderingPage = false;
        this.currentPageBeingRendered = 0;
      }
    },

    cancelCurrentRender() {
      if (this.currentRenderTask?.cancel) {
        try {
          this.currentRenderTask.cancel();
        } catch (e) {
        }
        this.isRenderingPage = false;
        this.currentPageBeingRendered = 0;
        this.currentRenderTask = null;
      }
    },

    clearCanvasContent() {
      try {
        const canvas = this.$refs.pdfCanvas;
        if (canvas && canvas.getContext) {
          const ctx = canvas.getContext("2d");
          if (ctx) {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
          }
        }
      } catch (e) {
      }
    },

    clearSpecificError(pdfId, type = null) {
      this.pdfLoadingErrors = this.pdfLoadingErrors.filter(
        (err) => err.pdfId !== pdfId || (type && err.type !== type)
      );
    },

    async prevPage() {
      if (!this.canGoPrevPage) return;
      this.cancelCurrentRender();
      if (this.currentSelectedDocumentData)
        this.currentSelectedDocumentData.currentPage--;
      await this.renderCurrentPage();
    },
    async nextPage() {
      if (!this.canGoNextPage) return;
      this.cancelCurrentRender();
      if (this.currentSelectedDocumentData)
        this.currentSelectedDocumentData.currentPage++;
      await this.renderCurrentPage();
    },
    async prevDocument() {
      if (!this.canGoPrevDoc) return;
      await this.loadAndRenderDocument(this.currentDocumentIndex - 1);
    },
    async nextDocument() {
      if (!this.canGoNextDoc) return;
      await this.loadAndRenderDocument(this.currentDocumentIndex + 1);
    },

    async fetchUserSignatures() {
      this.isLoadingSignatures = true;
      this.signatureError = null;
      this.userSignatures = [];
      try {
        const res = await axios.get(
          `/protected-resource/Signature/getsignatures/${this.signerId}`
        );
        const rawSignatures = res.data || [];
        this.userSignatures = rawSignatures.map((sig) => ({
          id: sig.signatureId,
          signatureBase: sig.signatureBase,
          sigExtension: sig.sigExtension?.toLowerCase() || "png",
          type: sig.signatureType || "Signature",
        }));
      } catch (error) {
        this.signatureError = `Impossible de charger vos signatures: ${
          error.response?.data?.message || error.message || "Erreur inconnue"
        }`;
      } finally {
        this.isLoadingSignatures = false;
      }
    },

    formatSignatureDataUrl(signature) {
      if (!signature || !signature.signatureBase) return "";
      const extension = signature.sigExtension;
      let prefix = `data:image/${extension};base64,`;
      if (extension === "svg") {
        prefix = `data:image/svg+xml;base64,`;
      }
      return prefix + signature.signatureBase;
    },

    selectSignature(id) {
      if (this.isSubmitting) return;
      this.selectedSignatureId = id;
    },

    async startSigningProcess() {
      if (!this.canPerformAction) return;
      this.signatureError = null;
      this.selectedSignatureId = null;
      this.showDrawingPadWithinModal = false;

      await this.fetchUserSignatures();

      if (!this.signatureError) {
        this.showSignatureSelection = true;
      } else {
        this.actionError = this.signatureError;
      }
    },

    async confirmSignatureSelection() {
      if (!this.selectedSignatureId) {
        this.signatureError = "Veuillez sélectionner une signature avant de continuer.";
        return;
      }
      this.signatureError = null;
      this.showSignatureSelection = false;

      if (this.TransType && this.TransType.toUpperCase() === this.digigoTypeIdentifier) {
        await this.initiateDigigoCheckAndFlow();
      } else {
        this.isSubmitting = true;
        try {
          await this.requestOtpAndShowPinModal();
        } catch (otpError) {
          this.signatureError = `Erreur lors de la demande OTP : ${otpError.response?.data?.message || otpError.message || 'Inconnue'}.`;
          this.showSignatureSelection = true;
        } finally {
          this.isSubmitting = false;
        }
      }
    },
    async initiateDigigoCheckAndFlow() {
      this.digigoInitialCheckLoading = true;
      this.digigoIsLoading = false;
      this.showDigigoModal = true;
      this.digigoStatusMessage = "";
      this.digigoStatusType = "";
      this.digigoInputEmail = "";

      try {
        const response = await axios.get(`${DIGIGO_API_BASE_URL}/getDigiGoAccount/${this.signerId}`);
        if (response.status === 200 && response.data && typeof response.data === 'string') {
          this.digigoIsLinked = true;
          this.digigoLinkedEmail = response.data;
        } else if (response.status === 204) {
          this.digigoIsLinked = false;
          this.digigoLinkedEmail = "";
          this.digigoStatusMessage = "Aucun compte DigiGo n'est lié. Veuillez en lier un pour continuer.";
          this.digigoStatusType = "info";
        } else { 
          this.digigoIsLinked = false;
          this.digigoLinkedEmail = "";
          this.digigoStatusMessage = `Réponse inattendue (${response.status}) du service DigiGo.`;
          this.digigoStatusType = "error";
        }
      } catch (error) {
        this.digigoIsLinked = false;
        this.digigoLinkedEmail = "";
        if (error.response) {
            if (error.response.status === 404) {
                this.digigoStatusMessage = "Aucun compte DigiGo n'est lié. Veuillez en lier un pour continuer.";
                this.digigoStatusType = "info";
            } else if (error.response.status === 401) {
                this.digigoStatusMessage = "Session expirée ou non autorisé. Veuillez vous reconnecter.";
                this.digigoStatusType = "error";
            } else {
                this.digigoStatusMessage = `Erreur lors de la vérification du statut DigiGo: ${error.response.data?.message || error.message || 'Erreur inconnue'}`;
                this.digigoStatusType = "error";
            }
        } else if (error.request) {
            this.digigoStatusMessage = "Erreur réseau lors de la vérification du statut DigiGo.";
            this.digigoStatusType = "error";
        } else {
            this.digigoStatusMessage = `Erreur technique: ${error.message}`;
            this.digigoStatusType = "error";
        }
      } finally {
        this.digigoInitialCheckLoading = false;
      }
    },

    async linkDigigoAccountInModal() {
      this.digigoStatusMessage = "";
      this.digigoStatusType = "";

      if (!this.digigoInputEmail || !/\S+@\S+\.\S+/.test(this.digigoInputEmail)) {
        this.digigoStatusMessage = "Veuillez entrer une adresse e-mail DigiGo valide.";
        this.digigoStatusType = "error";
        return;
      }
      
      this.digigoIsLoading = true;
      try {
        const response = await axios.post(
          `${DIGIGO_API_BASE_URL}/AddDigigoAccount/${encodeURIComponent(this.digigoInputEmail)}/user/${this.signerId}`,
          {}
        );

        if (response.status === 200 || response.status === 201) {
          this.digigoStatusMessage = "Votre compte NeoSign a été lié avec succès à DigiGo.";
          this.digigoStatusType = "success";
          this.digigoIsLinked = true;
          this.digigoLinkedEmail = this.digigoInputEmail;
          this.digigoInputEmail = "";
        } else { 
          this.digigoStatusMessage = `Réponse inattendue (${response.status}) lors de la liaison.`;
          this.digigoStatusType = "error";
        }
      } catch (error) {
        this.digigoStatusType = "error";
        const errorData = error.response?.data;
        const backendMessage = errorData?.message || errorData?.title || (typeof errorData === "string" ? errorData : null);
        if (error.response) {
          if (error.response.status === 400) this.digigoStatusMessage = `Échec (requête invalide): ${backendMessage || "Vérifiez l'e-mail."}`;
          else if (error.response.status === 401) this.digigoStatusMessage = "Non autorisé. Reconnectez-vous.";
          else if (error.response.status === 409) this.digigoStatusMessage = `Conflit: ${backendMessage || "E-mail DigiGo déjà utilisé/lié."}`;
          else if (error.response.status === 404) this.digigoStatusMessage = `Ressource non trouvée: ${backendMessage || "E-mail DigiGo ou service indisponible."}`;
          else this.digigoStatusMessage = `Erreur serveur (${error.response.status}): ${backendMessage || 'Impossible de lier.'}`;
        } else if (error.request) this.digigoStatusMessage = "Erreur réseau. Impossible de lier le compte.";
        else this.digigoStatusMessage = `Erreur technique: ${error.message || 'Réessayez.'}`;
      } finally {
        this.digigoIsLoading = false;
      }
    },

    async confirmUnlinkDigigoInModal() {
        if (window.confirm(`Êtes-vous sûr de vouloir délier le compte DigiGo : ${this.digigoLinkedEmail} ?`)) {
            await this.unlinkDigigoAccountInModal();
        }
    },

    async unlinkDigigoAccountInModal() {
      this.digigoStatusMessage = "";
      this.digigoStatusType = "";
      this.digigoIsLoading = true;

      try {
        const response = await axios.delete(`${DIGIGO_API_BASE_URL}/deleteAccountDigigo/${this.signerId}`);
        if (response.status === 200 || response.status === 204) {
          this.digigoStatusMessage = "Le compte DigiGo a été délié avec succès.";
          this.digigoStatusType = "success";
          this.digigoIsLinked = false;
          this.digigoLinkedEmail = "";
        } else {
          this.digigoStatusMessage = `Réponse inattendue (${response.status}) lors de la déliaison.`;
          this.digigoStatusType = "error";
        }
      } catch (error) {
        this.digigoStatusType = "error";
        const errorData = error.response?.data;
        const backendMessage = errorData?.message || errorData?.title || (typeof errorData === "string" ? errorData : null);
        if (error.response) {
          if (error.response.status === 401) this.digigoStatusMessage = "Non autorisé. Reconnectez-vous.";
          else if (error.response.status === 404) this.digigoStatusMessage = `Impossible de délier: ${backendMessage || "Lien non trouvé."}`;
          else this.digigoStatusMessage = `Échec déconnexion (${error.response.status}): ${backendMessage || 'Impossible de traiter.'}`;
        } else if (error.request) this.digigoStatusMessage = "Erreur réseau. Impossible de délier.";
        else this.digigoStatusMessage = `Erreur technique: ${error.message || 'Réessayez.'}`;
      } finally {
        this.digigoIsLoading = false;
      }
    },
     async proceedFromDigigoModalToOtp() {
      if (!this.digigoIsLinked) {
        this.digigoStatusMessage = "Veuillez d'abord lier un compte DigiGo ou assurez-vous qu'il est correctement lié.";
        this.digigoStatusType = "error";
        return;
      }
      
      this.digigoIsLoading = true;
      try {
        await this.requestOtpAndShowPinModal();
        this.showDigigoModal = false;
      } catch (otpError) {
        this.digigoStatusMessage = `Erreur lors de la demande OTP : ${otpError.response?.data?.message || otpError.message || 'Inconnue'}.`;
        this.digigoStatusType = 'error';
      } finally {
        this.digigoIsLoading = false;
      }
    },
    async requestOtpAndShowPinModal() {
      this.actionError = null;
      try {
        await axios.post(`/protected-resource/Otp/addotp/${this.signerId}`);
        this.showPinModal = true;
        this.pinValues = Array(this.pinValues.length).fill("");
        this.$nextTick(() => {
          this.$refs.pinInputs?.[0]?.focus();
        });
      } catch (error) {
        this.showPinModal = false;
        throw error; 
      }
    },
    
    cancelDigigoModal() {
        this.showDigigoModal = false;
        this.showSignatureSelection = true;
        this.digigoStatusMessage = "";
        this.digigoStatusType = "";
        this.digigoInputEmail = "";
    },
    getSelectedSignatureLabel() {
      const sig = this.userSignatures.find(
        (s) => s.id === this.selectedSignatureId
      );
      const label = sig
        ? sig.type || `Signature ID: ${String(sig.id).substring(0, 6)}...`
        : "Aucune sélectionnée";
      return label;
    },

    initializeSignaturePadModal() {
      nextTick(async () => {
        const canvas = this.$refs.signaturePadCanvasModal;
        if (!canvas) {
          return;
        }

        if (this.signaturePadInstanceModal) {
          this.signaturePadInstanceModal.off();
        }

        this.signaturePadInstanceModal = new SignaturePad(canvas, {
          penColor: "rgb(0, 0, 0)",
          backgroundColor: "rgba(255, 255, 255, 0)",
          minWidth: 2,
          maxWidth: 4,
        });

        this.signaturePadInstanceModal.clear();
        await this.setCanvasDimensionsModal(canvas);

        this.signaturePadInstanceModal.addEventListener("beginStroke", () => {
          this.isDrawingPadEmptyModal = false;
        });
        this.isDrawingPadEmptyModal = true;

        if (this.resizeObserver) {
          this.resizeObserver.observe(canvas);
        }
      });
    },
    async setCanvasDimensionsModal(canvas) {
      if (!canvas || !this.signaturePadInstanceModal) return;
      const parentElement = canvas.parentElement;
      if (!parentElement) {
        return;
      }

      const parentWidth =
        parentElement.clientWidth > 20 ? parentElement.clientWidth - 10 : 300;
      const logicalWidth = Math.max(Math.min(parentWidth, 500), 250);
      const logicalHeight = Math.round(logicalWidth * 0.5);

      const ratio = Math.max(window.devicePixelRatio || 1, 1);

      const data =
        this.signaturePadInstanceModal &&
        !this.signaturePadInstanceModal.isEmpty()
          ? this.signaturePadInstanceModal.toDataURL()
          : null;

      canvas.width = logicalWidth * ratio;
      canvas.height = logicalHeight * ratio;
      canvas.style.width = `${logicalWidth}px`;
      canvas.style.height = `${logicalHeight}px`;

      const ctx = canvas.getContext("2d");
      if (ctx) {
        ctx.scale(ratio, ratio);
        await nextTick();
      }

      if (this.signaturePadInstanceModal) {
        if (data) {
          this.signaturePadInstanceModal.fromDataURL(data);
          this.isDrawingPadEmptyModal = false;
        } else {
          this.signaturePadInstanceModal.clear();
          this.isDrawingPadEmptyModal = true;
        }
      }
    },
    async resizeSignaturePadCanvasModal() {
      const canvas = this.$refs.signaturePadCanvasModal;
      if (
        canvas &&
        this.showDrawingPadWithinModal &&
        this.signaturePadInstanceModal
      ) {
        await this.setCanvasDimensionsModal(canvas);
      }
    },
    activateDrawingPadWithinModal() {
      if (this.userSignatures.length < SIGNATURE_LIMIT) {
        this.showDrawingPadWithinModal = true;
        this.initializeSignaturePadModal();
      } else {
      }
    },
    cancelDrawingWithinModal() {
      this.showDrawingPadWithinModal = false;
      if (this.signaturePadInstanceModal) {
        const canvas = this.$refs.signaturePadCanvasModal;
        if (canvas && this.resizeObserver) {
          this.resizeObserver.unobserve(canvas);
        }
        this.signaturePadInstanceModal.off();
        this.signaturePadInstanceModal = null;
      }
    },
    clearSignaturePadWithinModal() {
      if (this.signaturePadInstanceModal) {
        this.signaturePadInstanceModal.clear();
        this.isDrawingPadEmptyModal = true;
      }
    },
    async saveDrawnSignatureWithinModal() {
      if (
        !this.signaturePadInstanceModal ||
        this.signaturePadInstanceModal.isEmpty()
      ) {
        this.signatureError =
          "Veuillez dessiner votre signature avant d'enregistrer.";
        return;
      }
      if (this.userSignatures.length >= SIGNATURE_LIMIT) {
        this.signatureError = "Limite de signatures atteinte.";
        return;
      }
      if (this.isSubmitting) return;

      this.isSubmitting = true;
      this.signatureError = null;

      try {
        const base64DataURL =
          this.signaturePadInstanceModal.toDataURL("image/png");
        const base64String = base64DataURL.split(",")[1];

        await axios.post(`/protected-resource/Signature/AddSignature/${this.signerId}`, {
          sigBase64: base64String,
          signatureType: "Dessinee",
          sigExtension: "png",
        });

        await this.fetchUserSignatures();
        this.cancelDrawingWithinModal();
      } catch (error) {
        this.signatureError = `Erreur lors de l'enregistrement: ${
          error.response?.data?.message || error.message || "Inconnue"
        }`;
      } finally {
        this.isSubmitting = false;
      }
    },
    async handleFileUploadWithinModal(event) {
      const file = event.target.files?.[0];
      const resetInput = () => {
        event.target.value = null;
      };

      if (!file) {
        resetInput();
        return;
      }
      if (this.userSignatures.length >= SIGNATURE_LIMIT) {
        this.signatureError = `Limite de ${SIGNATURE_LIMIT} signatures atteinte.`; 
        resetInput();
        return;
      }
      if (this.isSubmitting) {
        resetInput();
        return;
      }

      const validTypes = ["image/png", "image/jpeg", "image/svg+xml"];
      if (!validTypes.includes(file.type)) {
        this.signatureError =
          "Type de fichier invalide. Veuillez choisir PNG, JPG, ou SVG."; 
        resetInput();
        return;
      }

      const reader = new FileReader();
      reader.onload = async (e_reader) => {
        this.isSubmitting = true;
        this.signatureError = null;
        try {
          const base64DataURL = e_reader.target.result;
          const base64String = base64DataURL.split(",")[1];
          const extension = file.name.split(".").pop().toLowerCase();
          const signatureType = `Upload ${extension.toUpperCase()}`;

          await axios.post(`/protected-resource/Signature/AddSignature/${this.signerId}`, {
            sigBase64: base64String,
            signatureType: signatureType,
            sigExtension: extension,
          });

          await this.fetchUserSignatures();
        } catch (error) {
          this.signatureError = `Erreur lors de l'ajout: ${
            error.response?.data?.message || error.message || "Inconnue"
          }`;
        } finally {
          this.isSubmitting = false;
          resetInput();
        }
      };
      reader.onerror = (error) => {
        this.signatureError =
          "Erreur lors de la lecture du fichier sélectionné.";
        resetInput();
      };
      reader.readAsDataURL(file);
    },

    async removeUserSignature(signatureIdToRemove) {
      if (!signatureIdToRemove) {
        return;
      }
      if (this.isSubmitting) return;

      this.isSubmitting = true;
      this.signatureError = null;

      try {
        const apiUrl = `/protected-resource/Signature/remove/${this.signerId}/${signatureIdToRemove}`;
        await axios.delete(apiUrl);

        const wasSelected = this.selectedSignatureId === signatureIdToRemove;
        await this.fetchUserSignatures();
        if (wasSelected) {
          this.selectedSignatureId = null;
        }
      } catch (error) {
        this.signatureError = `Erreur lors de la suppression: ${
          error.response?.data?.message || error.message || "Inconnue"
        }`;
      } finally {
        this.isSubmitting = false;
      }
    },

    handlePinInput(event, index) {
      const value = event.target.value;
      if (!/^\d?$/.test(value)) {
        this.pinValues[index] = "";
        event.target.value = "";
        return;
      }
      this.pinValues[index] = value;
      if (value.length === 1 && index < this.pinValues.length - 1) {
        this.$nextTick(() => this.$refs.pinInputs?.[index + 1]?.focus());
      }
      if (this.actionError) this.actionError = null;
    },
    handlePinBackspace(event, index) {
      if (index > 0 && !this.pinValues[index]) {
        this.$nextTick(() => this.$refs.pinInputs?.[index - 1]?.focus());
      }
      if (this.actionError) this.actionError = null;
    },

    cancelAction() {
      this.showPinModal = false;
      this.showSignatureSelection = false;
      this.showRejectionModal = false;
      this.showDigigoModal = false; 
      
      this.cancelDrawingWithinModal();
      this.pinValues = Array(this.pinValues.length).fill("");
      this.rejectionComment = "";
      this.actionError = null;
      this.signatureError = null;
      this.selectedSignatureId = null;
      
      this.digigoStatusMessage = "";
      this.digigoStatusType = "";
      this.digigoInputEmail = "";
      
      this.isSubmitting = false;
      this.isResendingOtp = false;
      this.digigoIsLoading = false;
      this.digigoInitialCheckLoading = false;
    },

    async resendOtp() {
      if (this.isResendingOtp || this.isSubmitting) return;
      this.isResendingOtp = true;
      this.actionError = null;

      try {
        await axios.post(`/protected-resource/Otp/addotp/${this.signerId}`);
        this.pinValues = Array(this.pinValues.length).fill("");
        this.$nextTick(() => {
          this.$refs.pinInputs?.[0]?.focus();
        });
      } catch (error) {
        this.actionError = `Erreur lors du renvoi du code: ${
          error.response?.data?.message || error.message || "Inconnue"
        }`;
      } finally {
        this.isResendingOtp = false;
      }
    },

  async submitSignatureWithOtp() {
    if (!this.selectedSignatureId || !this.isPinComplete) {
      this.actionError = !this.selectedSignatureId
        ? "Veuillez sélectionner une signature."
        : "Code OTP invalide ou incomplet.";
      return;
    }

    if (this.isResendingOtp) return;

    const pin = this.finalPin;
    this.isSubmitting = true;
    this.actionError = null;

    try {
      await axios.get(`/protected-resource/Otp/verify/${this.signerId}/otp/${pin}`);

      const signApiUrl = `/protected-resource/Transaction/sign/${this.signerId}/uuid/${this.transactionUuid}/signature/${this.selectedSignatureId}`;
      const signResponse = await axios.post(signApiUrl);

      if (signResponse.data === null || signResponse.data === '') {
          this.$router.push('/Success');
      } else if (typeof signResponse.data === 'string' && signResponse.data.startsWith('http')) {
          window.location.href = signResponse.data; 
      } else {
          this.actionError = "Réponse de signature inattendue.";
          this.isSubmitting = false;
      }
      
    } catch (err) {
      this.isSubmitting = false;
      if (err.config?.url?.includes("/protected-resource/Otp/verify")) {
        this.actionError = `Échec Vérification OTP: ${
          err.response?.data?.message ||
          err.response?.statusText ||
          err.message ||
          "Code invalide ou expiré."
        }`;
        this.pinValues = Array(this.pinValues.length).fill("");
        this.$nextTick(() => this.$refs.pinInputs?.[0]?.focus());
      } else if (err.config?.url?.includes("/protected-resource/Transaction/sign")) {
        this.actionError = `Échec de la Signature: ${
          err.response?.data?.message ||
          err.message ||
          "Erreur inconnue lors de la finalisation."
        }`;
      } else {
        this.actionError = `Une erreur s'est produite: ${
          err.response?.data?.message || err.message || "Erreur inconnue"
        }`;
      }
    }
  },


    async submitRejection() {
      if (!this.rejectionComment.trim()) {
        this.actionError = "Le commentaire de rejet est obligatoire.";
        return;
      }
      if (this.isSubmitting) return;

      this.isSubmitting = true;
      this.actionError = null;
      const reason = this.rejectionComment.trim();

      try {
        const encodedReason = encodeURIComponent(reason);
        const apiUrl = `/protected-resource/Transaction/rejet/${this.signerId}/uuid/${this.transactionUuid}/Reason/${encodedReason}`;
        await axios.post(apiUrl);

        this.cancelAction();
       
        this.currentDocumentIndex = -1;
        this.documents = [];
        this.activePdfDocuments = {};
        this.clearCanvasContent();
        setTimeout(this.goBack, 100);
      } catch (err) {
        this.actionError = `Échec du Rejet: ${
          err.response?.data?.message || err.message || "Inconnue"
        }`;
        this.isSubmitting = false;
      }
    },

    showRejectionModalForCurrentDoc() {
      if (this.isActionInProgress && !this.showRejectionModal) return;

      this.showRejectionModal = true;
      this.rejectionComment = "";
      this.actionError = null;
      this.$nextTick(() => {
        document.getElementById("rejection-comment")?.focus();
      });
    },

    goBack() {
      if (window.history.length > 1 && document.referrer) {
        this.$router.go(-1);
      } else {
        this.$router.push("/home");
      }
    },
  },
};
</script>

<style scoped>
canvas#pdf-canvas-main {
  display: block;
  margin: auto;
}
.touch-none {
  touch-action: none;
}
.aspect-video {
  aspect-ratio: 16 / 9;
}
canvas[ref="signaturePadCanvasModal"] {
  max-width: 100%;
  height: auto;
  display: block;
  margin: 0 auto;
}
.form-input {
  @apply block w-full py-2 px-3 border border-gray-300 rounded-md text-sm shadow-sm placeholder-gray-400;
  @apply focus:outline-none focus:ring-2 focus:ring-offset-1 focus:ring-[#3498DB] focus:border-[#3498DB];
  @apply transition duration-150 ease-in-out;
  @apply disabled:bg-gray-100 disabled:text-gray-500 disabled:cursor-not-allowed;
}
</style>