<template>
  <div class="signature-placement-container mx-auto p-4 md:p-6 lg:p-8">
    <div class="grid grid-cols-1 lg:grid-cols-6 gap-6">

      <div class="lg:col-span-4">
        <!-- Document Information (now above PDF canvas) -->
        <div class="flex-grow text-center px-2 mb-3 w-full sm:w-3/4 md:w-2/3 lg:w-3/4 mx-auto">
          <h2 v-if="currentDocument" class="text-base md:text-lg font-medium text-gray-800 truncate" :title="`Document ${currentDocumentDisplayIndex} sur ${totalDocuments}`">
            Document : ({{ currentDocumentDisplayIndex }} / {{ totalDocuments }})
          </h2>
          <div v-else-if="isLoadingDocument">
               <span class="text-sm text-blue-600 animate-pulse">Chargement document...</span>
          </div>
          <div v-else>
            <span class="text-sm text-red-600">Aucun document chargé.</span>
          </div>
        </div>

        <!-- PDF Canvas and Overlays -->
        <div class="relative pdf-canvas-container mb-3" ref="canvasContainerElement">
          <div v-if="isRenderingPage" class="absolute inset-0 bg-white bg-opacity-70 flex items-center justify-center z-20 backdrop-blur-sm rounded">
                <span class="text-base font-medium text-blue-700 animate-pulse">Rendu page {{ renderingPageInfo }}...</span>
          </div>
          <canvas ref="pdfCanvasElement" class="border-2 border-gray-300 block mx-auto max-w-full h-auto shadow-md rounded" :class="{'opacity-50': isRenderingPage}"></canvas>

          <!-- Placed Signatures -->
          <div
            v-for="(signature) in visibleSignaturesOnPage"
            :key="`static-sig-${signature.uniqueId}`"
            class="signature-visual no-select"
            :style="{
              left: signature.displayX + 'px',
              top: signature.displayY + 'px',
              width: `${SIGNATURE_BOX_DIMENSIONS.width}px`,
              height: `${SIGNATURE_BOX_DIMENSIONS.height}px`,
              backgroundColor: getSignatoryColorStyle(signature.email, 0.8),
              borderColor: getSignatoryColorStyle(signature.email, 1),
            }"
            aria-hidden="true"
          >
            <span class="text-xs truncate px-1 font-semibold text-gray-900 block w-full text-center">
              {{ signature.nom }} {{ signature.prenom }}
            </span>
            <span class="text-xs text-gray-600 truncate px-1 block w-full text-center">
              {{ signature.email }}
            </span>
            <span
              class="absolute -top-1 -right-1 text-xs font-bold bg-white rounded-full px-1.5 py-0.5 text-center border leading-none"
              :style="{ color: getSignatoryColorStyle(signature.email, 1), borderColor: getSignatoryColorStyle(signature.email, 1) }"
              :aria-label="`Numéro signature ${getSignatureIndexInDocument(signature.uniqueId) + 1}`"
            >
               {{ getSignatureIndexInDocument(signature.uniqueId) + 1 }}
            </span>
          </div>

          <!-- Placed Paraphes -->
          <div
            v-for="(paraphe) in visibleParaphesOnPage"
            :key="`static-par-${paraphe.uniqueId}`"
            class="paraphe-visual no-select paraphe-font"
            :style="{
              left: paraphe.displayX + 'px',
              top: paraphe.displayY + 'px',
              width: `${PARAPHE_BOX_DIMENSIONS.width}px`,
              height: `${PARAPHE_BOX_DIMENSIONS.height}px`,
              backgroundColor: getSignatoryColorStyle(paraphe.email, 0.7),
              borderColor: getSignatoryColorStyle(paraphe.email, 1),
            }"
            aria-hidden="true"
          >
            <span>{{ getInitials(paraphe) }}</span>
          </div>
        </div>

        <!-- Combined Document and Page Navigation Bar (now below PDF canvas) -->
        <div class="flex justify-between items-center my-3 w-full sm:w-3/4 md:w-2/3 lg:w-3/4 mx-auto">
          <button
            @click="previousDocument"
            :disabled="!canNavigatePreviousDocument"
            class="px-3 h-9 text-sm font-medium text-gray-700 bg-white rounded-lg border border-gray-300 hover:bg-gray-100 hover:text-blue-700 focus:z-10 focus:ring-2 focus:ring-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-150 flex-shrink-0"
            aria-label="Document précédent"
          >
            Doc préc.
          </button>

          <!-- Page Navigation -->
          <div class="flex items-center justify-center flex-grow mx-2">
            <button
              @click="previousPage"
              :disabled="!canNavigatePreviousPage"
              class="flex items-center justify-center px-3 h-9 text-gray-600 hover:text-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-150 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-1"
              aria-label="Page précédente"
            >
              <svg class="w-5 h-5" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m17 16-4-4 4-4m-6 8-4-4 4-4"/>
              </svg>
            </button>
            <span class="text-sm text-gray-700 mx-4 whitespace-nowrap" aria-live="polite">
              Page
              <span class="font-semibold text-gray-900">{{ currentPageNumber }}</span>
              sur
              <span class="font-semibold text-gray-900">{{ totalPageCount }}</span>
            </span>
            <button
              @click="nextPage"
              :disabled="!canNavigateNextPage"
              class="flex items-center justify-center px-3 h-9 text-gray-600 hover:text-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-150 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-1"
              aria-label="Page suivante"
            >
              <svg class="w-5 h-5" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m7 16 4-4-4-4m6 8 4-4-4-4"/>
              </svg>
            </button>
          </div>

          <button
            @click="nextDocument"
            :disabled="!canNavigateNextDocument"
            class="px-3 h-9 text-sm font-medium text-gray-700 bg-white rounded-lg border border-gray-300 hover:bg-gray-100 hover:text-blue-700 focus:z-10 focus:ring-2 focus:ring-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-150 flex-shrink-0"
             aria-label="Document suivant"
          >
            Doc suiv.
          </button>
        </div>
      </div>

      <!-- Right Column: Placement instructions and lists -->
      <div class="lg:col-span-2">
        <div class="p-4 bg-gray-50 rounded-lg border border-gray-200 shadow-sm mb-6">
          <h3 class="text-lg font-semibold mb-2 text-gray-800">1. Placer une signature</h3>
          <p class="text-sm mb-4 text-gray-600">
            Touchez/Cliquez et déplacez une boîte ci-dessous sur le document à gauche.
          </p>
          <div v-if="(!availableSignatoriesForSignature || availableSignatoriesForSignature.length === 0) && totalSignatories > 0" class="mt-2 p-3 bg-blue-50 rounded-md text-blue-700 text-sm border border-blue-200">
            Tous les signataires ont une signature placée sur ce document.
          </div>

          <div v-if="totalSignatories === 0" class="mt-2 p-3 bg-yellow-100 rounded-md text-yellow-800 text-sm border border-yellow-200">
            Aucun signataire n'a été fourni pour ce processus.
          </div>

          <div class="space-y-2 mt-2 signatory-source-list">
             <div
               v-for="signatory in availableSignatoriesForSignature"
               :key="`sig-src-${signatory.email}`"
               :ref="'draggableSignatoryDiv-sig-' + signatory.email"
               class="signatory-draggable-source no-select flex flex-col justify-center items-center p-2 border rounded-md shadow-sm cursor-grab active:cursor-grabbing bg-white"
               :style="{
                   backgroundColor: getSignatoryColorStyle(signatory.email, 0.2),
                   borderColor: getSignatoryColorStyle(signatory.email, 0.6),
                   width: `${SIGNATURE_BOX_DIMENSIONS.width}px`,
                   height: `${SIGNATURE_BOX_DIMENSIONS.height}px`,
                   'touch-action': 'none',
               }"
               @pointerdown="handlePointerDown($event, signatory, 'signature')"
               @dragstart.prevent
               draggable="false"
               role="button"
               :aria-label="`Glisser pour placer la signature de ${signatory.nom || ''} ${signatory.prenom || ''}`"
             >
                <svg
                   xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5"
                   :stroke="getSignatoryColorStyle(signatory.email, 1)" class="size-4 mb-0.5 pointer-events-none flex-shrink-0">
                   <path stroke-linecap="round" stroke-linejoin="round" d="M15.042 21.672 13.684 16.6m0 0-2.51 2.225.569-9.47 5.227 7.917-3.286-.672Zm-7.518-.267A8.25 8.25 0 1 1 20.25 10.5M8.288 14.212A5.25 5.25 0 1 1 17.25 10.5" />
                </svg>
                <span class="text-xs font-semibold truncate px-1 text-center pointer-events-none block w-full">
                   {{ signatory.nom }} {{ signatory.prenom }}
                 </span>
                 <span class="text-xs text-gray-600 truncate px-1 text-center pointer-events-none block w-full">
                   ({{ signatory.email }})
                 </span>
             </div>
          </div>
        </div>

        <div class="p-4 bg-gray-50 rounded-lg border border-gray-200 shadow-sm">
          <h3 class="text-lg font-semibold mb-2 text-gray-800">2. Placer un paraphe</h3>
           <p class="text-sm mb-1 text-gray-600">
            Déplacez un paraphe sur le document.
          </p>
          <!-- Removed: v-if="currentPageNumber !== 1" warning for paraphes -->
          <div v-if="(!availableSignatoriesForParaphe || availableSignatoriesForParaphe.length === 0) && totalSignatories > 0" class="mt-2 p-3 bg-blue-50 rounded-md text-blue-700 text-sm border border-blue-200">
            Tous les signataires ont un paraphe placé sur ce document.
          </div>
          <div v-if="totalSignatories === 0" class="mt-2 p-3 bg-yellow-100 rounded-md text-yellow-800 text-sm border border-yellow-200">
            Aucun signataire disponible pour les paraphes.
          </div>

          <!-- Removed: v-if="currentPageNumber === 1" wrapper for paraphe source list -->
          <div class="space-y-2 mt-2 signatory-source-list">
             <div
               v-for="signatory in availableSignatoriesForParaphe"
               :key="`par-src-${signatory.email}`"
               :ref="'draggableSignatoryDiv-par-' + signatory.email"
               class="paraphe-draggable-source no-select flex flex-col justify-center items-center p-1 border rounded-md shadow-sm cursor-grab active:cursor-grabbing bg-white"
               :style="{
                   backgroundColor: getSignatoryColorStyle(signatory.email, 0.2),
                   borderColor: getSignatoryColorStyle(signatory.email, 0.6),
                   width: `${PARAPHE_BOX_DIMENSIONS.width}px`,
                   height: `${PARAPHE_BOX_DIMENSIONS.height}px`,
                   'touch-action': 'none',
               }"
               @pointerdown="handlePointerDown($event, signatory, 'paraphe')"
               @dragstart.prevent
               draggable="false"
               role="button"
               :aria-label="`Glisser pour placer le paraphe de ${signatory.nom || ''} ${signatory.prenom || ''}`"
             >
                <span class="text-lg font-bold paraphe-font pointer-events-none block w-full text-center" :style="{ color: getSignatoryColorStyle(signatory.email, 1), lineHeight: '1.1' }">
                   {{ getInitials(signatory) }}
                 </span>
                 <span class="text-xxs text-gray-500 truncate px-1 text-center pointer-events-none block w-full mt-0.5">
                   ({{ signatory.nom }} {{ signatory.prenom }})
                 </span>
             </div>
          </div>
        </div>


        <div class="bg-gray-50 border border-gray-200 rounded-lg mt-6 p-4 shadow-sm">
          <h3 class="text-lg font-semibold mb-2 text-gray-800">
            Éléments placés
          </h3>
           <p class="text-xs text-gray-500 mb-3 italic">
            Document actuel: Signatures: {{ signaturesForCurrentDocument.length }} / {{ totalSignatories }}, Paraphes: {{ paraphesForCurrentDocument.length }} / {{ totalSignatories }}
          </p>
          
          <div v-if="hasViewedAllDocuments && totalDocuments > 0" class="my-2 p-3 bg-green-50 rounded-md text-green-700 text-sm border border-green-200">
             Vous avez navigué à travers tous les documents. Vous pouvez maintenant passer à l'étape suivante.
          </div>


          <h4 class="text-md font-medium mt-3 mb-1 text-gray-700">Signatures:</h4>
          <div v-if="signaturesForCurrentDocument.length === 0 && totalSignatories > 0" class="text-sm text-gray-500 mb-2">
            Aucune signature placée.
          </div>
           <transition-group name="list-transition" tag="div" class="space-y-2">
             <div
                v-for="(signature) in signaturesForCurrentDocument"
                :key="`placed-list-sig-${signature.uniqueId}`"
                class="list-transition-item border bg-white rounded-md p-2.5 shadow-sm flex justify-between items-center"
                :style="{ borderLeft: `5px solid ${getSignatoryColorStyle(signature.email, 1)}`}"
              >
               <div class="mx-2 text-sm flex-grow overflow-hidden">
                 <p class="font-semibold text-gray-800 truncate" :title="`${signature.nom} ${signature.prenom}`">
                    <span class="font-bold mr-1">{{ getSignatureIndexInDocument(signature.uniqueId) + 1 }}.</span>
                    {{ signature.nom }} {{ signature.prenom }}
                 </p>
                  <p class="text-xs text-gray-500 break-words" :title="signature.email">
                    {{ signature.email }}
                  </p>
                 <p class="text-xs text-gray-600 mt-0.5">Page : {{ signature.page }}</p>
               </div>
               <button
                 @click="removePlacedSignature(signature)"
                 class="px-2 py-1 text-xs text-white bg-red-600 rounded-md hover:bg-red-700 ml-2 flex-shrink-0 transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-1"
                  :aria-label="`Supprimer la signature de ${signature.nom || ''} ${signature.prenom || ''}`"
               >
                 Supprimer
               </button>
             </div>
          </transition-group>

          <h4 class="text-md font-medium mt-4 mb-1 text-gray-700">Paraphes:</h4>
           <div v-if="paraphesForCurrentDocument.length === 0 && totalSignatories > 0" class="text-sm text-gray-500 mb-2">
            Aucun paraphe placé.
          </div>
          <transition-group name="list-transition" tag="div" class="space-y-2">
             <div
                v-for="(paraphe) in paraphesForCurrentDocument"
                :key="`placed-list-par-${paraphe.uniqueId}`"
                class="list-transition-item border bg-white rounded-md p-2.5 shadow-sm flex justify-between items-center"
                :style="{ borderLeft: `5px solid ${getSignatoryColorStyle(paraphe.email, 1)}`}"
              >
               <div class="mx-2 text-sm flex-grow overflow-hidden">
                 <p class="font-semibold text-gray-800 truncate paraphe-font" :title="`${paraphe.nom} ${paraphe.prenom}`">
                    <span class="font-bold mr-1 non-paraphe-font">{{ getParapheIndexInDocument(paraphe.uniqueId) + 1 }}.</span>
                    {{ getInitials(paraphe) }}
                 </p>
                  <p class="text-xs text-gray-500 break-words" :title="paraphe.email">
                    Signataire: {{ paraphe.nom }} {{ paraphe.prenom }} ({{ paraphe.email }})
                  </p>
                 <p class="text-xs text-gray-600 mt-0.5">Page : {{ paraphe.page }}</p>
               </div>
               <button
                 @click="removePlacedParaphe(paraphe)"
                 class="px-2 py-1 text-xs text-white bg-red-600 rounded-md hover:bg-red-700 ml-2 flex-shrink-0 transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-1"
                  :aria-label="`Supprimer le paraphe de ${paraphe.nom || ''} ${paraphe.prenom || ''}`"
               >
                 Supprimer
               </button>
             </div>
          </transition-group>
        </div>
      </div>

    </div>

    <div
      v-if="isDraggingActive"
      ref="ghostDraggableElement"
      class="signatory-draggable-ghost no-select flex flex-col justify-center items-center p-2 border-2 border-dashed rounded-md shadow-xl bg-white bg-opacity-90"
      :style="ghostElementStyle"
      aria-hidden="true"
    >
       <svg
         v-if="currentlyDraggedItem?.type === 'signature'"
         xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5"
         :stroke="getSignatoryColorStyle(currentlyDraggedItem?.signatory?.email || '', 1)"
         class="size-5 mb-1 flex-shrink-0">
         <path stroke-linecap="round" stroke-linejoin="round" d="M15.042 21.672 13.684 16.6m0 0-2.51 2.225.569-9.47 5.227 7.917-3.286-.672Zm-7.518-.267A8.25 8.25 0 1 1 20.25 10.5M8.288 14.212A5.25 5.25 0 1 1 17.25 10.5" />
       </svg>
       <span v-if="currentlyDraggedItem?.type === 'signature'" class="text-xs font-semibold truncate px-1 text-center text-gray-900 block w-full">
           {{ currentlyDraggedItem?.signatory?.nom }} {{ currentlyDraggedItem?.signatory?.prenom }}
       </span>
        <span v-if="currentlyDraggedItem?.type === 'paraphe'" class="text-lg font-bold paraphe-font pointer-events-none block w-full text-center" :style="{ color: getSignatoryColorStyle(currentlyDraggedItem?.signatory?.email || '', 1), lineHeight: '1.1' }">
           {{ getInitials(currentlyDraggedItem?.signatory) }}
       </span>
       <span class="text-xs text-gray-600 truncate px-1 text-center block w-full" :class="currentlyDraggedItem?.type === 'paraphe' ? 'mt-0.5': ''">
           ({{ currentlyDraggedItem?.signatory?.email }})
       </span>
    </div>
  </div>
</template>

<script>
import { markRaw, defineComponent } from "vue";
import * as pdfjsLib from "pdfjs-dist/legacy/build/pdf";
import * as PdfWorker from 'pdfjs-dist/legacy/build/pdf.worker.mjs';

if (typeof window !== 'undefined') {
  if (!window.pdfjsWorker) {
    window.pdfjsWorker = PdfWorker;
  }
   if (typeof pdfjsLib.GlobalWorkerOptions.workerSrc !== 'string') {
       pdfjsLib.GlobalWorkerOptions.workerSrc = window.pdfjsWorker; 
   }
}

const SIGNATURE_BOX_DIMENSIONS = { width: 150, height: 60 };
const PARAPHE_BOX_DIMENSIONS = { width: 70, height: 35 };
const PDF_RENDER_SCALE_FACTOR = 0.75;
const PLACEMENT_BOUNDS_TOLERANCE = 5;
const NEGATIVE_COORDINATE_CLAMP_THRESHOLD = -5;

export default defineComponent({
  name: 'SignaturePlacement',
  props: {
     documents: {
        type: Array,
        required: true,
        default: () => [],
        validator: (docs) => Array.isArray(docs) && docs.every(doc => doc && typeof doc.docId === 'string' && typeof doc.docBase64 === 'string'),
    },
    signataires: {
        type: Array,
        default: () => [],
        validator: (sigs) => Array.isArray(sigs) && sigs.every(s => s && typeof s.email === 'string' && typeof s.nom === 'string' && typeof s.prenom === 'string'&& typeof s.mobile === 'string'),
    },
  },
  emits: ['item-positions', 'error-occurred', 'all-documents-viewed'],
  data() {
    return {
      currentDocumentInternalIndex: -1,
      pdfDocumentInstance: null,
      totalPageCount: 0,
      currentPageNumber: 1,
      isLoadingDocument: false,
      isRenderingPage: false,
      renderingPageInfo: '',
      pdfCanvasContext: null,
      currentRenderScale: PDF_RENDER_SCALE_FACTOR,
      allPlacedSignatures: {},
      allPlacedParaphes: {},
      signatoryColorCache: {},
      isDraggingActive: false,
      currentlyDraggedItem: null, 
      dragStartOffset: { x: 0, y: 0 },
      ghostElementStyle: {
          position: 'fixed', left: '-9999px', top: '-9999px',
          width: `${SIGNATURE_BOX_DIMENSIONS.width}px`,
          height: `${SIGNATURE_BOX_DIMENSIONS.height}px`,
          backgroundColor: 'rgba(255, 255, 255, 0.9)', borderColor: 'blue',
          borderWidth: '2px', borderStyle: 'dashed', borderRadius: '0.375rem',
          boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
          zIndex: 1000, pointerEvents: 'none', cursor: 'grabbing',
          transition: 'opacity 0.1s ease-out, width 0.1s ease-out, height 0.1s ease-out', opacity: 0,
      },
      activePointerId: null,
      viewedDocumentIds: new Set(), 
    };
  },
  computed: {
    SIGNATURE_BOX_DIMENSIONS() { return SIGNATURE_BOX_DIMENSIONS; },
    PARAPHE_BOX_DIMENSIONS() { return PARAPHE_BOX_DIMENSIONS; },
    totalDocuments() { return this.documents.length; },
    totalSignatories() { return this.signataires.length; },
    currentDocumentDisplayIndex() { return this.totalDocuments > 0 ? this.currentDocumentInternalIndex + 1 : 0; },
    currentDocument() {
      if (this.currentDocumentInternalIndex >= 0 && this.currentDocumentInternalIndex < this.totalDocuments) {
        return this.documents[this.currentDocumentInternalIndex];
      }
      return null;
    },
    signaturesForCurrentDocument() { return this.allPlacedSignatures[this.currentDocument?.docId] || []; },
    paraphesForCurrentDocument() { return this.allPlacedParaphes[this.currentDocument?.docId] || []; },

    visibleSignaturesOnPage() { return this.signaturesForCurrentDocument.filter(sig => sig.page === this.currentPageNumber); },
    // MODIFIED: Allow paraphes on any page
    visibleParaphesOnPage() { return this.paraphesForCurrentDocument.filter(par => par.page === this.currentPageNumber); },

    availableSignatoriesForSignature() {
        if (!this.currentDocument) return [];
        const placedEmails = new Set(this.signaturesForCurrentDocument.map(sig => sig.email));
        return this.signataires.filter(s => s && s.email && !placedEmails.has(s.email));
    },
    availableSignatoriesForParaphe() {
        if (!this.currentDocument) return [];
        const placedEmails = new Set(this.paraphesForCurrentDocument.map(par => par.email));
        return this.signataires.filter(s => s && s.email && !placedEmails.has(s.email));
    },
    canNavigatePreviousPage() {
        return this.currentDocument && this.currentPageNumber > 1 && !this.isRenderingPage && !this.isLoadingDocument;
    },
    canNavigateNextPage() {
        return this.currentDocument && this.currentPageNumber < this.totalPageCount && !this.isRenderingPage && !this.isLoadingDocument;
    },
     canNavigatePreviousDocument() {
        return this.currentDocumentInternalIndex > 0 && !this.isLoadingDocument;
    },
    canNavigateNextDocument() {
        return this.currentDocumentInternalIndex < this.totalDocuments - 1 && !this.isLoadingDocument;
    },
    hasViewedAllDocuments() {
        if (this.totalDocuments === 0) return true;
        return this.viewedDocumentIds.size === this.totalDocuments;
    }
  },
  mounted() {
    const canvasElement = this.$refs.pdfCanvasElement;
    if (canvasElement instanceof HTMLCanvasElement) {
        this.pdfCanvasContext = canvasElement.getContext('2d');
    } else {
         this.handleError("Canvas element reference is not valid.", "Initialization");
    }
    this.initializeFirstDocument();
  },
  beforeUnmount() {
    this.cleanUpCurrentPdfResources();
    this.cleanUpPointerListeners();
  },
 watch: {
      signataires: {
          handler() { this.signatoryColorCache = {}; }, deep: true
      },
      documents: {
          handler(newDocs, oldDocs) {
               if (newDocs !== oldDocs || newDocs?.length !== oldDocs?.length) {
                   this.viewedDocumentIds.clear(); 
                   this.reinitializeOnDocumentsChange();
               }
          },
      },
      hasViewedAllDocuments(newValue) {
        if (newValue && this.totalDocuments > 0) { 
          this.$emit('all-documents-viewed');
          console.log("All documents have been viewed. User can proceed to the next step.");
        }
      }
  },
  methods: {
    handleError(message, context = "General") {
        this.$emit('error-occurred', { context, message });
        console.error(`[${context}] ${message}`);
        this.isLoadingDocument = false;
        this.isRenderingPage = false;
    },
    initializeFirstDocument() {
        if (this.totalDocuments > 0) {
           this.loadDocumentByIndex(0);
        } else {
            if (this.hasViewedAllDocuments) { 
                this.$emit('all-documents-viewed');
                 console.log("No documents to view. User can proceed to the next step.");
            }
        }
    },
    reinitializeOnDocumentsChange() {
        this.viewedDocumentIds.clear(); 
        if (this.totalDocuments > 0) {
            let targetIndex = (this.currentDocumentInternalIndex >= 0 && this.currentDocumentInternalIndex < this.totalDocuments)
                              ? this.currentDocumentInternalIndex
                              : 0;
            this.loadDocumentByIndex(targetIndex);
        } else {
            this.cleanUpCurrentPdfResources();
            this.allPlacedSignatures = {};
            this.allPlacedParaphes = {};
            this.notifyPositionsUpdate();
            if (this.hasViewedAllDocuments) {
                 this.$emit('all-documents-viewed');
                 console.log("Document list cleared. User can proceed (if applicable).");
            }
        }
    },
    cleanUpCurrentPdfResources() {
        this.destroyPdfInstance();
        this.clearCanvasArea();
        this.currentDocumentInternalIndex = -1;
        this.currentPageNumber = 1;
        this.totalPageCount = 0;
        this.isLoadingDocument = false;
        this.isRenderingPage = false;
        this.renderingPageInfo = '';
        if (this.isDraggingActive) {
            this.cancelActiveDrag();
        }
    },
    clearCanvasArea() {
        const canvas = this.$refs.pdfCanvasElement;
        if (this.pdfCanvasContext && canvas instanceof HTMLCanvasElement) {
            this.pdfCanvasContext.clearRect(0, 0, canvas.width, canvas.height);
            canvas.width = 1; canvas.height = 1;
            canvas.style.width = 'auto'; canvas.style.height = 'auto';
        }
    },
    destroyPdfInstance() {
        if (this.pdfDocumentInstance && typeof this.pdfDocumentInstance.destroy === 'function') {
            try { this.pdfDocumentInstance.destroy(); } catch (e) { /* Ignore */ }
        }
        this.pdfDocumentInstance = null;
    },

    async loadDocumentByIndex(index) {
        if (this.isLoadingDocument || index < 0 || index >= this.totalDocuments) return;
        this.isLoadingDocument = true;
        this.destroyPdfInstance();
        this.clearCanvasArea();

        const documentData = this.documents[index];
        if (!documentData?.docId || !documentData?.docBase64) {
            this.handleError(`Document data at index ${index} is invalid.`, "Document Loading");
            this.isLoadingDocument = false;
            return;
        }
        try {
             const pdfDataUint8 = Uint8Array.from(atob(documentData.docBase64), c => c.charCodeAt(0));
             const loadingTask = pdfjsLib.getDocument({ data: pdfDataUint8 });
             const loadedPdf = await loadingTask.promise;

             if (!loadedPdf?.numPages || typeof loadedPdf.getPage !== 'function') {
                throw new Error("Invalid PDF object structure after loading.");
             }
             this.pdfDocumentInstance = markRaw(loadedPdf);
             this.totalPageCount = loadedPdf.numPages;
             this.currentPageNumber = 1; 
             this.currentDocumentInternalIndex = index;
             
             if (documentData.docId) {
                this.viewedDocumentIds.add(documentData.docId);
             }
             
             await this.renderPdfPage(1);
        } catch (error) {
             this.destroyPdfInstance(); this.clearCanvasArea();
             this.currentDocumentInternalIndex = -1; this.currentPageNumber = 1; this.totalPageCount = 0;
             this.handleError(`Failed to load document ${documentData.docId}: ${error.message}`, "Document Loading");
        } finally {
             this.isLoadingDocument = false;
        }
    },

    async renderPdfPage(pageNumber) {
       if (this.isRenderingPage || !this.pdfDocumentInstance?.getPage || !this.pdfCanvasContext) return;
       if (pageNumber < 1 || pageNumber > this.totalPageCount) return;
       this.isRenderingPage = true;
       this.renderingPageInfo = `${pageNumber}/${this.totalPageCount}`;
       const canvas = this.$refs.pdfCanvasElement;

       if (!(canvas instanceof HTMLCanvasElement)) {
            this.handleError("Canvas element is not available for rendering.", "Page Rendering");
            this.isRenderingPage = false;
            return;
       }
       try {
           const page = await this.pdfDocumentInstance.getPage(pageNumber);
           const viewport = page.getViewport({ scale: this.currentRenderScale });
           canvas.height = viewport.height; canvas.width = viewport.width;
           canvas.style.height = `${Math.round(viewport.height)}px`; canvas.style.width = `${Math.round(viewport.width)}px`;
           const renderContext = { canvasContext: this.pdfCanvasContext, viewport: viewport };
           await page.render(renderContext).promise;
           this.currentPageNumber = pageNumber;
       } catch (error) {
            this.handleError(`Error rendering page ${pageNumber}: ${error.message}`, "Page Rendering");
       } finally {
           this.isRenderingPage = false;
           this.renderingPageInfo = '';
       }
    },

    previousPage() { if (this.canNavigatePreviousPage) { this.renderPdfPage(this.currentPageNumber - 1); } },
    nextPage() { if (this.canNavigateNextPage) { this.renderPdfPage(this.currentPageNumber + 1); } },
    previousDocument() { if (this.canNavigatePreviousDocument) { this.loadDocumentByIndex(this.currentDocumentInternalIndex - 1); } },
    nextDocument() { if (this.canNavigateNextDocument) { this.loadDocumentByIndex(this.currentDocumentInternalIndex + 1); } },

    getInitials(signatory) {
      if (!signatory || !signatory.nom || !signatory.prenom) return '?.?.';
      const nomInitial = signatory.nom[0] ? signatory.nom[0].toUpperCase() : '';
      const prenomInitial = signatory.prenom[0] ? signatory.prenom[0].toUpperCase() : '';
      return `${nomInitial}.${prenomInitial}.`;
    },
    getSignatureIndexInDocument(uniqueId) { return this.signaturesForCurrentDocument.findIndex(sig => sig.uniqueId === uniqueId); },
    getParapheIndexInDocument(uniqueId) { return this.paraphesForCurrentDocument.findIndex(par => par.uniqueId === uniqueId); },
    hashCode(str) { let hash = 0; if (!str || str.length === 0) return hash; for (let i = 0; i < str.length; i++) { const char = str.charCodeAt(i); hash = ((hash << 5) - hash) + char; hash = hash & hash; } return Math.abs(hash); },
    getSignatoryColorStyle(email, opacity = 1) { if (!email) return `hsla(0, 0%, 70%, ${opacity})`; const cacheKey = `${email}-${opacity}`; if (this.signatoryColorCache[cacheKey]) { return this.signatoryColorCache[cacheKey]; } const baseKey = `${email}_base_hsl`; if (!this.signatoryColorCache[baseKey]) { const hash = this.hashCode(email); const hue = hash % 360; const saturation = 60 + (hash % 31); const lightness = 45 + (hash % 16); this.signatoryColorCache[baseKey] = { h: hue, s: saturation, l: lightness }; } const base = this.signatoryColorCache[baseKey]; const color = `hsla(${base.h}, ${base.s}%, ${base.l}%, ${opacity})`; this.signatoryColorCache[cacheKey] = color; return color; },

    handlePointerDown(event, signatory, type) { 
      if (!event.isPrimary || this.isDraggingActive || this.isLoadingDocument || this.isRenderingPage) { return; }
      const docId = this.currentDocument?.docId;
      const sourceElement = event.currentTarget;

      if (!docId) {
          if (sourceElement && typeof sourceElement.classList !== 'undefined') { sourceElement.classList.add('shake'); setTimeout(() => sourceElement.classList.remove('shake'), 500); }
          return;
      }
      if (type === 'signature' && this.signaturesForCurrentDocument.some(sig => sig.email === signatory.email)) {
          if (sourceElement && typeof sourceElement.classList !== 'undefined') { sourceElement.classList.add('shake'); setTimeout(() => sourceElement.classList.remove('shake'), 500); }
          this.handleError(`${signatory.nom} a déjà une signature sur ce document.`, "Placement Signature");
          return;
      }
      if (type === 'paraphe') {
          // MODIFIED: Removed currentPageNumber !== 1 check
          if (this.paraphesForCurrentDocument.some(p => p.email === signatory.email)) {
              if (sourceElement && typeof sourceElement.classList !== 'undefined') { sourceElement.classList.add('shake'); setTimeout(() => sourceElement.classList.remove('shake'), 500); }
              this.handleError(`${signatory.nom} a déjà un paraphe sur ce document.`, "Placement Paraphe");
              return;
          }
      }
      event.preventDefault();
      this.currentlyDraggedItem = { signatory: { ...signatory }, type };
      this.isDraggingActive = true; this.activePointerId = event.pointerId;
      const itemDimensions = type === 'signature' ? SIGNATURE_BOX_DIMENSIONS : PARAPHE_BOX_DIMENSIONS;
      const sourceRect = sourceElement.getBoundingClientRect();
      this.dragStartOffset = { x: event.clientX - sourceRect.left, y: event.clientY - sourceRect.top };
      const initialGhostX = event.clientX - this.dragStartOffset.x; const initialGhostY = event.clientY - this.dragStartOffset.y;

      this.ghostElementStyle = {
          ...this.ghostElementStyle, left: `${initialGhostX}px`, top: `${initialGhostY}px`,
          width: `${itemDimensions.width}px`, height: `${itemDimensions.height}px`,
          opacity: 1, cursor: 'grabbing',
          backgroundColor: this.getSignatoryColorStyle(signatory.email, 0.8),
          borderColor: this.getSignatoryColorStyle(signatory.email, 1),
      };
      try { sourceElement.setPointerCapture(this.activePointerId); } catch (e) { /* Ignore */ }
      window.addEventListener("pointermove", this.handlePointerMove); window.addEventListener("pointerup", this.handlePointerUp); window.addEventListener("pointercancel", this.handlePointerUp);
    },
    handlePointerMove(event) {
      if (!this.isDraggingActive || event.pointerId !== this.activePointerId) { return; }
      const newX = event.clientX - this.dragStartOffset.x; const newY = event.clientY - this.dragStartOffset.y;
      this.ghostElementStyle.left = `${newX}px`; this.ghostElementStyle.top = `${newY}px`;
    },
    handlePointerUp(event) {
      if (!this.isDraggingActive || event.pointerId !== this.activePointerId) { return; }
      try {
           const originalDraggable = event.target;
           const itemType = this.currentlyDraggedItem?.type;
           const itemEmail = this.currentlyDraggedItem?.signatory?.email;
           const refName = itemType === 'signature' ? `draggableSignatoryDiv-sig-${itemEmail}` : `draggableSignatoryDiv-par-${itemEmail}`;
           const sourceElement = this.$refs[refName];

           if (sourceElement && Array.isArray(sourceElement) && sourceElement.length > 0 && sourceElement[0] instanceof HTMLElement && typeof sourceElement[0].releasePointerCapture === 'function') {
             sourceElement[0].releasePointerCapture(this.activePointerId);
           } else if (sourceElement instanceof HTMLElement && typeof sourceElement.releasePointerCapture === 'function') {
               sourceElement.releasePointerCapture(this.activePointerId);
           } else if (originalDraggable && typeof originalDraggable.releasePointerCapture === 'function') {
                originalDraggable.releasePointerCapture(this.activePointerId);
           }
      } catch (e) { /* console.warn("Error releasing pointer capture:", e); */ }

      const ghostElement = this.$refs.ghostDraggableElement; const canvasElement = this.$refs.pdfCanvasElement; const canvasContainer = this.$refs.canvasContainerElement;

      if (ghostElement && canvasElement && canvasContainer instanceof HTMLElement && this.currentlyDraggedItem) {
          const ghostRect = ghostElement.getBoundingClientRect(); const containerRect = canvasContainer.getBoundingClientRect();
          const isOverlapping = !( ghostRect.right < containerRect.left + PLACEMENT_BOUNDS_TOLERANCE || ghostRect.left > containerRect.right - PLACEMENT_BOUNDS_TOLERANCE || ghostRect.bottom < containerRect.top + PLACEMENT_BOUNDS_TOLERANCE || ghostRect.top > containerRect.bottom - PLACEMENT_BOUNDS_TOLERANCE );

          if (isOverlapping) {
              const itemType = this.currentlyDraggedItem.type;
              const signatory = this.currentlyDraggedItem.signatory;
              const itemDimensions = itemType === 'signature' ? SIGNATURE_BOX_DIMENSIONS : PARAPHE_BOX_DIMENSIONS;
              const canvasRect = canvasElement.getBoundingClientRect();
              let relativeX = ghostRect.left - canvasRect.left; let relativeY = ghostRect.top - canvasRect.top;
              relativeX = Math.max(0, Math.min(relativeX, canvasRect.width - itemDimensions.width));
              relativeY = Math.max(0, Math.min(relativeY, canvasRect.height - itemDimensions.height));

              if (itemType === 'signature') this.addSignatureAtPosition(signatory, relativeX, relativeY);
              // MODIFIED: Simplified paraphe placement, removed page 1 check
              else if (itemType === 'paraphe') {
                  this.addParapheAtPosition(signatory, relativeX, relativeY);
              }
          }
      }
      this.resetDragState();
    },
    cancelActiveDrag() {
       if (this.isDraggingActive && this.currentlyDraggedItem) {
           try {
              const itemType = this.currentlyDraggedItem.type;
              const itemEmail = this.currentlyDraggedItem.signatory.email;
              const refName = itemType === 'signature' ? `draggableSignatoryDiv-sig-${itemEmail}` : `draggableSignatoryDiv-par-${itemEmail}`;
              const originalDraggable = this.$refs[refName]; 
              const elementToRelease = Array.isArray(originalDraggable) ? originalDraggable[0] : originalDraggable;
              if (elementToRelease instanceof HTMLElement && typeof elementToRelease.releasePointerCapture === 'function') {
                 elementToRelease.releasePointerCapture(this.activePointerId);
              }
            } catch (e) { /* Ignore */ }
           this.resetDragState();
       }
    },
    resetDragState() {
       this.isDraggingActive = false; this.currentlyDraggedItem = null; this.dragStartOffset = { x: 0, y: 0 };
       this.ghostElementStyle.opacity = 0; this.ghostElementStyle.left = '-9999px'; this.ghostElementStyle.top = '-9999px';
       this.activePointerId = null; this.cleanUpPointerListeners();
    },
    cleanUpPointerListeners() {
      window.removeEventListener("pointermove", this.handlePointerMove); window.removeEventListener("pointerup", this.handlePointerUp); window.removeEventListener("pointercancel", this.handlePointerUp);
    },

    _calculatePdfCoordinates(displayX, displayY, itemDimensionsCss) {
        const canvas = this.$refs.pdfCanvasElement;
        if (!(canvas instanceof HTMLCanvasElement) || canvas.width <=1) throw new Error("Canvas not ready.");
        const pageHeightCss = canvas.height; const itemHeightCss = itemDimensionsCss.height;
        const pdfX_raw = displayX / this.currentRenderScale;
        const pdfY_raw = (pageHeightCss - displayY - itemHeightCss) / this.currentRenderScale;
        let finalPdfX = pdfX_raw;
        if (finalPdfX < 0 && finalPdfX > NEGATIVE_COORDINATE_CLAMP_THRESHOLD) finalPdfX = 0;
        else if (finalPdfX < NEGATIVE_COORDINATE_CLAMP_THRESHOLD) throw new Error(`Calculated PDF X (${finalPdfX.toFixed(1)}) out of bounds.`);
        let finalPdfY = pdfY_raw;
        if (finalPdfY < 0 && finalPdfY > NEGATIVE_COORDINATE_CLAMP_THRESHOLD) finalPdfY = 0;
        else if (finalPdfY < NEGATIVE_COORDINATE_CLAMP_THRESHOLD) throw new Error(`Calculated PDF Y (${finalPdfY.toFixed(1)}) out of bounds.`);
        const storedPdfX = Math.round(finalPdfX); const storedPdfY = Math.round(finalPdfY);
        if(storedPdfX < 0 || storedPdfY < 0) throw new Error(`Stored PDF coords negative (X: ${storedPdfX}, Y: ${storedPdfY}).`);
        return { storedPdfX, storedPdfY };
    },

     addSignatureAtPosition(signatory, displayX, displayY) {
        if (!signatory?.email || !this.currentDocument || !this.pdfDocumentInstance) { this.handleError("Cannot add signature.", "Signature Placement"); return; }
        const docId = this.currentDocument.docId;
        if (this.signaturesForCurrentDocument.some(sig => sig.email === signatory.email)) { this.handleError(`${signatory.nom||''} a déjà une signature.`, "Signature Placement"); return; }
        try {
              const { storedPdfX, storedPdfY } = this._calculatePdfCoordinates(displayX, displayY, SIGNATURE_BOX_DIMENSIONS);
              const signatureData = { uniqueId: `${docId}-sig-${signatory.email}-${Date.now()}`, docId, email: signatory.email, nom: signatory.nom || '', prenom: signatory.prenom || '', mobile: signatory.mobile || '', page: this.currentPageNumber, pdfX: storedPdfX, pdfY: storedPdfY, displayX: parseFloat(displayX.toFixed(2)), displayY: parseFloat(displayY.toFixed(2)), pdfWidth: Math.round(SIGNATURE_BOX_DIMENSIONS.width / this.currentRenderScale), pdfHeight: Math.round(SIGNATURE_BOX_DIMENSIONS.height / this.currentRenderScale) };
              const currentSignatures = this.allPlacedSignatures[docId] || [];
              this.allPlacedSignatures = { ...this.allPlacedSignatures, [docId]: [...currentSignatures, signatureData] };
              this.notifyPositionsUpdate();
          } catch (error) { this.handleError(`Failed to add signature: ${error.message}`, "Signature Placement"); }
    },
    addParapheAtPosition(signatory, displayX, displayY) {
        // MODIFIED: Removed currentPageNumber !== 1 check
        if (!signatory?.email || !this.currentDocument || !this.pdfDocumentInstance) { this.handleError("Cannot add paraphe.", "Paraphe Placement"); return; }
        const docId = this.currentDocument.docId;
        if (this.paraphesForCurrentDocument.some(p => p.email === signatory.email)) { this.handleError(`${signatory.nom||''} a déjà un paraphe.`, "Paraphe Placement"); return; }
        try {
            const { storedPdfX, storedPdfY } = this._calculatePdfCoordinates(displayX, displayY, PARAPHE_BOX_DIMENSIONS);
            // MODIFIED: Set page to currentPageNumber
            const parapheData = { uniqueId: `${docId}-par-${signatory.email}-${Date.now()}`, docId, email: signatory.email, nom: signatory.nom || '', prenom: signatory.prenom || '', mobile: signatory.mobile || '', page: this.currentPageNumber, pdfX: storedPdfX, pdfY: storedPdfY, displayX: parseFloat(displayX.toFixed(2)), displayY: parseFloat(displayY.toFixed(2)), pdfWidth: Math.round(PARAPHE_BOX_DIMENSIONS.width / this.currentRenderScale), pdfHeight: Math.round(PARAPHE_BOX_DIMENSIONS.height / this.currentRenderScale) };
            const currentParaphes = this.allPlacedParaphes[docId] || [];
            this.allPlacedParaphes = { ...this.allPlacedParaphes, [docId]: [...currentParaphes, parapheData] };
            this.notifyPositionsUpdate();
        } catch (error) { this.handleError(`Failed to add paraphe: ${error.message}`, "Paraphe Placement"); }
    },
    removePlacedSignature(signatureToRemove) {
       if (!signatureToRemove?.uniqueId || !signatureToRemove?.docId) return;
       const { docId, uniqueId } = signatureToRemove; const currentSignatures = this.allPlacedSignatures[docId] || [];
       const updatedSignatures = currentSignatures.filter(sig => sig.uniqueId !== uniqueId);
       if (updatedSignatures.length < currentSignatures.length) {
           const newAllSignatures = { ...this.allPlacedSignatures };
           if (updatedSignatures.length === 0) delete newAllSignatures[docId]; else newAllSignatures[docId] = updatedSignatures;
           this.allPlacedSignatures = newAllSignatures; this.notifyPositionsUpdate();
       }
     },
     removePlacedParaphe(parapheToRemove) {
       if (!parapheToRemove?.uniqueId || !parapheToRemove?.docId) return;
       const { docId, uniqueId } = parapheToRemove; const currentParaphes = this.allPlacedParaphes[docId] || [];
       const updatedParaphes = currentParaphes.filter(par => par.uniqueId !== uniqueId);
       if (updatedParaphes.length < currentParaphes.length) {
           const newAllParaphes = { ...this.allPlacedParaphes };
           if (updatedParaphes.length === 0) delete newAllParaphes[docId]; else newAllParaphes[docId] = updatedParaphes;
           this.allPlacedParaphes = newAllParaphes; this.notifyPositionsUpdate();
       }
     },
     notifyPositionsUpdate() { 
        this.$emit("item-positions", {
            signatures: JSON.parse(JSON.stringify(this.allPlacedSignatures)),
            paraphes: JSON.parse(JSON.stringify(this.allPlacedParaphes))
        });
     },
  },
});
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Caveat:wght@400;700&display=swap');

.no-select { user-select: none; -webkit-user-select: none; -moz-user-select: none; -ms-user-select: none; }
.signature-placement-container { position: relative; overflow-x: hidden; }
.pdf-canvas-container { position: relative; width: fit-content; margin-left: auto; margin-right: auto; }
canvas { display: block; max-width: 100%; height: auto; background-color: #fff; }
.signature-visual, .paraphe-visual { position: absolute; box-shadow: 0 1px 3px rgba(0,0,0,0.2); border-width: 1px; border-style: solid; cursor: default; display: flex; flex-direction: column; justify-content: center; align-items: center; overflow: hidden; padding: 4px; z-index: 10; box-sizing: border-box; border-radius: 0.25rem; background-clip: padding-box; }
.paraphe-visual { padding: 2px; }
.paraphe-font { font-family: 'Caveat', cursive; font-weight: 700; font-size: 1.2rem; line-height: 1; color: #000; }
.non-paraphe-font { font-family: inherit; font-weight: bold; font-size: inherit; }
.signatory-draggable-source, .paraphe-draggable-source { box-sizing: border-box; position: relative; transition: transform 0.1s ease-in-out, box-shadow 0.1s ease-in-out; overflow: hidden; }
.signatory-draggable-source:active, .paraphe-draggable-source:active { transform: scale(1.05); box-shadow: 0 4px 8px rgba(0,0,0,0.2); z-index: 20; cursor: grabbing !important; }
.signatory-draggable-ghost { box-sizing: border-box; }
button:disabled { opacity: 0.6; cursor: not-allowed; }
.list-transition-item { transition: all 0.3s cubic-bezier(0.55,0,0.1,1); }
.list-transition-enter-from, .list-transition-leave-to { opacity: 0; transform: translateX(30px) scale(0.95); }
.list-transition-leave-active { position: absolute; width: calc(100% - 2rem); }
@keyframes shake { 0%, 100% { transform: translateX(0); } 25% { transform: translateX(-4px); } 50% { transform: translateX(4px); } 75% { transform: translateX(-4px); } }
.shake { animation: shake 0.35s cubic-bezier(.36,.07,.19,.97) both; }
.text-xxs { font-size: 0.65rem; line-height: 0.9rem; }
</style>