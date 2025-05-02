<template>
    <div class="min-h-screen bg-gray-100 py-12 px-4 sm:px-6 lg:px-8">
      <!-- Notifications -->
      <div class="fixed top-6 left-1/2 transform -translate-x-1/2 z-50 space-y-4 w-full max-w-md px-4">
        <transition name="fade">
            <div v-if="uploadError" class="bg-red-50 border border-red-300 text-red-700 px-4 py-3 rounded-lg relative shadow-md flex items-start" role="alert">
                <svg class="w-5 h-5 mr-3 text-red-500 shrink-0 mt-0.5" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 20 20">
                    <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-11a1 1 0 10-2 0v4a1 1 0 102 0V7zm-1 7a1 1 0 100 2 1 1 0 000-2z" clip-rule="evenodd" />
                </svg>
                <div>
                    <strong class="font-bold block">Erreur !</strong>
                    <span class="block sm:inline text-sm"> {{ uploadErrorMessage || 'Impossible de traiter les fichiers PDF. Veuillez réessayer.' }}</span>
                </div>
                <button @click="clearError" class="absolute top-2 right-2 text-red-500 hover:text-red-700 p-1">
                    <svg class="w-5 h-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                </button>
            </div>
        </transition>
      </div>

      <!-- Main Card -->
      <div class="max-w-2xl mx-auto bg-white p-8 rounded-xl shadow-lg transition-all duration-300">

        <!-- Step 1: File Selection Area (Always Visible unless processing succeeded) -->
        <div v-if="!transactionId">
          <h1 class="text-center text-xl font-semibold text-gray-800 mb-4"> Sélectionnez vos documents</h1>
          <p class="text-center text-gray-500 text-sm mb-6">Cliquez sur la zone ou glissez-déposez vos fichiers PDF.</p>

          <!-- Dropzone / Input Area -->
          <div
            @click="triggerFileInput"
            @dragover.prevent="handleDragOver"
            @dragleave.prevent="handleDragLeave"
            @drop.prevent="handleDrop"
            :class="['border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-colors duration-200',
                     isDraggingOver ? 'border-blue-500 bg-blue-50' : 'border-gray-300 hover:border-gray-400 bg-gray-50']"
            :aria-disabled="isLoading"
          >
            <input
              ref="fileInput"
              type="file"
              accept="application/pdf"
              @change="handleFileSelect"
              :disabled="isLoading"
              multiple
              class="hidden"
            />
            <div class="flex flex-col items-center justify-center space-y-3">
              <svg class="w-12 h-12 text-gray-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
              </svg>
              <p class="text-sm font-medium text-gray-700">
                <span class="text-blue-600">Cliquez pour choisir</span> ou glissez-déposez
              </p>
              <p class="text-xs text-gray-500">PDF uniquement</p>
            </div>
          </div>

          <!-- Selected Files List -->
          <div v-if="selectedFiles.length > 0 && !isLoading" class="mt-6">
            <h3 class="text-sm font-medium text-gray-700 mb-2">Fichiers sélectionnés :</h3>
            <ul class="space-y-2 max-h-40 overflow-y-auto pr-2">
              <li v-for="(file, index) in selectedFiles" :key="index" class="flex justify-between items-center text-sm bg-gray-100 p-2 rounded">
                <span class="truncate text-gray-800" :title="file.name">{{ file.name }}</span>
                <button @click="removeSelectedFile(index)" type="button" class="text-red-500 hover:text-red-700 ml-2 p-0.5 shrink-0" title="Supprimer">
                  <svg class="w-4 h-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </li>
            </ul>

            <!-- Process/Clear Buttons -->
            <div class="mt-6 flex flex-col sm:flex-row justify-end items-center gap-3">
                <button
                  @click="clearSelectedFiles"
                  type="button"
                  class="w-full sm:w-auto px-4 py-2 inline-flex items-center justify-center text-sm font-medium rounded-md border border-gray-300 bg-white text-gray-700 shadow-sm hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 transition-all"
                  :disabled="isLoading"
                >
                  Vider la sélection
                </button>
                <button
                    @click="processFiles"
                    type="button"
                    :disabled="isLoading || selectedFiles.length === 0"
                    class="w-full sm:w-auto px-5 py-2 inline-flex items-center justify-center gap-x-2 text-sm font-semibold rounded-md border border-transparent bg-blue-600 text-white hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    <span v-if="!isLoading">Traiter les fichiers</span>
                    <span v-else class="flex items-center justify-center">
                        <svg class="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                        Traitement...
                    </span>
                </button>
            </div>
          </div>
           <div v-else-if="isLoading" class="mt-6 text-center">
                <div class="flex items-center justify-center text-sm text-gray-600">
                    <svg class="animate-spin mr-3 h-5 w-5 text-blue-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                    Traitement des fichiers en cours...
                </div>
           </div>
        </div>

        <!-- Step 2: Success / Confirmation (Only if processing succeeded) -->
        <div v-if="transactionId && !isLoading" class="transition-opacity duration-500">
            <h1 class="text-center text-xl font-semibold text-green-700 mb-4"> Documents Ajoutée</h1>
             <div class="p-4 border border-green-200 rounded-lg bg-green-50">
                <h2 class="font-medium mb-3 text-green-800 text-md">Documents chargés avec succès :</h2>
                <ul class="space-y-1.5 mb-4 max-h-40 overflow-y-auto pr-2">
                    <li v-for="doc in pdfDocuments" :key="doc.docId || doc.fileName" class="text-sm text-gray-700 flex items-center" :title="doc.fileName">
                    <svg class="inline-block w-5 h-5 mr-2 text-green-600 shrink-0" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"/></svg>
                    <span class="truncate">{{ doc.fileName || `Document ID: ${doc.docId}` }}</span>
                    </li>
                </ul>
                <p class="text-xs text-gray-600 font-medium">Prêt à configurer les signataires.</p>
             </div>

          <!-- Continue/Cancel Buttons -->
          <div class="mt-6 flex flex-col sm:flex-row justify-between items-center gap-4">
            <button type="button" class="w-full sm:w-auto px-4 py-2 inline-flex items-center justify-center gap-x-1.5 text-sm font-medium rounded-lg border border-gray-300 bg-white text-gray-700 shadow-sm hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-gray-400 focus:ring-offset-2 transition-all" @click="cancelProcess">
              <svg class="shrink-0 size-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>
              Annuler 
            </button>
            <button type="button" class="w-full sm:w-auto px-5 py-2 inline-flex items-center justify-center gap-x-1.5 text-sm font-semibold rounded-lg border border-transparent bg-green-600 text-white hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 transition-all" @click="goToConfig">
              Continuer
              <svg class="shrink-0 size-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" /></svg>
            </button>
          </div>
        </div>

      </div> <!-- End Main Card -->
    </div>
  </template>

  <script>
  import instance from "../util/axios.js";
  import { useRouter } from "vue-router";

  export default {
    name: "ChargerPdf",
    setup() {
      const router = useRouter();
      return { router };
    },
    data() {
      return {
        selectedFiles: [], // Holds File objects selected by user
        pdfDocuments: [], // Holds processed documents from API {docId, fileName}
        transactionId: "", // ID from the backend after successful processing
        isLoading: false, // Indicates file reading or API call in progress
        isDraggingOver: false, // For dropzone visual feedback
        uploadError: false,
        uploadErrorMessage: "",
      };
    },
    methods: {
      triggerFileInput() {
          if (!this.isLoading) {
            this.$refs.fileInput.click();
          }
      },

      handleFileSelect(event) {
          this.clearError();
          if (event.target.files) {
            this.addFiles(event.target.files);
          }
          // Reset input value to allow selecting the same file again if removed
          this.resetFileInput();
      },

      handleDrop(event) {
          this.clearError();
          this.isDraggingOver = false; // Ensure style resets
          if (event.dataTransfer.files) {
            this.addFiles(event.dataTransfer.files);
          }
          this.resetFileInput(); // Also reset hidden input
      },

      addFiles(fileList) {
          const newPdfs = Array.from(fileList).filter(file => file.type === "application/pdf");

          if (Array.from(fileList).length > 0 && newPdfs.length === 0) {
              this.uploadErrorMessage = "Aucun fichier PDF valide n'a été trouvé parmi les fichiers déposés/sélectionnés.";
              this.uploadError = true;
              return;
          }

          // Optional: Prevent duplicates if needed
          newPdfs.forEach(newFile => {
              if (!this.selectedFiles.some(existingFile => existingFile.name === newFile.name && existingFile.size === newFile.size)) {
                  this.selectedFiles.push(newFile);
              }
          });
      },

      removeSelectedFile(index) {
        this.selectedFiles.splice(index, 1);
        this.resetFileInput(); // Allow re-selection
      },

      clearSelectedFiles() {
        this.selectedFiles = [];
        this.clearError();
        this.resetFileInput();
      },

      handleDragOver(event) {
        if (!this.isLoading) {
            this.isDraggingOver = true;
        }
      },

      handleDragLeave(event) {
        this.isDraggingOver = false;
      },

      async processFiles() {
        if (this.selectedFiles.length === 0 || this.isLoading) {
          return; // Should be disabled, but double-check
        }

        this.isLoading = true;
        this.clearError();
        this.pdfDocuments = []; // Clear previous results
        this.transactionId = "";

        // --- File Reading ---
        const fileReadPromises = this.selectedFiles.map(file => new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = e => resolve({
              fileName: file.name, // Keep original filename
              fileExtension: "pdf",
              fileBase64: e.target.result.split(",")[1],
              withQRSecure: false, qrPositionX: 0, qrPositionY: 0, qrPage: 0, // Default values
            });
            reader.onerror = error => {
              console.error(`Error reading file ${file.name}:`, error);
              reject(new Error(`Failed to read file ${file.name}`));
            };
            reader.readAsDataURL(file);
        }));

        let pdfsPayload;
        try {
            pdfsPayload = await Promise.all(fileReadPromises);
        } catch (readError) {
            console.error("Error during file reading:", readError);
            this.uploadErrorMessage = "Erreur lors de la lecture d'un ou plusieurs fichiers sélectionnés.";
            this.uploadError = true;
            this.isLoading = false;
            // Do not clear selectedFiles here, allow user to retry/modify
            return;
        }

        // --- API Call ---
        try {
            console.log("Sending to API:", pdfsPayload.map(p => p.fileName));
            const response = await instance.post("/api/Transaction/pdfs", pdfsPayload);

            // Store processed data locally from API response
            // Map original filenames back for display consistency
            this.pdfDocuments = response.data.documents.map((doc, index) => ({
            ...doc,
            fileName: pdfsPayload[index]?.fileName || `Document ${index + 1}`, // Use filename from payload sent
            }));
            this.transactionId = response.data.transId;

            console.log("PDFs processed successfully. Transaction ID:", this.transactionId);
            // Success: Clear the selection list as we move to the next step
            // this.selectedFiles = []; // Keep them maybe? Let's clear for now.
            // this.resetFileInput();

        } catch (error) {
            console.error("Error calling /api/Transaction/pdfs:", error);
            const backendError = error.response?.data?.message || error.response?.data || error.message;
            this.uploadErrorMessage = `Erreur serveur: ${backendError || 'Une erreur inconnue est survenue lors du traitement.'}`;
            this.uploadError = true;
            this.pdfDocuments = []; // Clear data on error
            this.transactionId = "";
            // Do not clear selectedFiles on error, allow retry
        } finally {
            this.isLoading = false;
        }
      },

      goToConfig() {
        if (this.transactionId && this.pdfDocuments.length > 0) {
          this.router.push(`/config/${this.transactionId}`);
        } else {
          // This case should ideally not happen if the button is correctly disabled
          this.uploadErrorMessage = "Données de transaction non disponibles. Veuillez réessayer.";
          this.uploadError = true;
          // Force back to selection state
          this.transactionId = "";
          this.pdfDocuments = [];
        }
      },

      // Renamed from cancelProcess to be clearer - this cancels *after* success
      cancelProcess() {
        // Reset entire state to start over
        this.pdfDocuments = [];
        this.transactionId = "";
        this.selectedFiles = [];
        this.clearError();
        this.isLoading = false; // Ensure loading is off
        this.resetFileInput();
        console.log("Process cancelled, returning to file selection.");
        // Optional: Navigate away if needed
        this.$router.push("/home");
      },

      clearError() {
        this.uploadError = false;
        this.uploadErrorMessage = "";
      },

      resetFileInput() {
        // Helper to clear the file input value so change event fires again for same file
        const input = this.$refs.fileInput;
        if (input) {
          input.value = null;
        }
      }
    },
  };
  </script>

  <style scoped>
    /* Fade transition for error message */
    .fade-enter-active, .fade-leave-active {
      transition: opacity 0.5s ease;
    }
    .fade-enter-from, .fade-leave-to {
      opacity: 0;
    }

    /* Simple scrollbar styling for file list */
    .max-h-40::-webkit-scrollbar {
        width: 6px;
    }
    .max-h-40::-webkit-scrollbar-track {
        background: #f1f1f1;
        border-radius: 3px;
    }
    .max-h-40::-webkit-scrollbar-thumb {
        background: #cccccc;
        border-radius: 3px;
    }
    .max-h-40::-webkit-scrollbar-thumb:hover {
        background: #aaaaaa;
    }
  </style>