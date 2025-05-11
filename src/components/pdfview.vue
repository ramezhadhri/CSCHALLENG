<template>
  <div class="signature-placement-container mx-auto p-4 md:p-6 lg:p-8">
    <div class="grid grid-cols-1 lg:grid-cols-6 gap-6">

      <div class="lg:col-span-4">
        <div class="flex justify-between items-center mb-3 w-full sm:w-3/4 md:w-2/3 lg:w-3/4 mx-auto">
          <button
            @click="previousDocument"
            :disabled="!canNavigatePreviousDocument"
            class="px-3 h-9 text-sm font-medium text-gray-700 bg-white rounded-lg border border-gray-300 hover:bg-gray-100 hover:text-blue-700 focus:z-10 focus:ring-2 focus:ring-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-150"
            aria-label="Document précédent"
          >
            Doc préc.
          </button>
          <div class="flex-grow text-center px-2">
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
          <button
            @click="nextDocument"
            :disabled="!canNavigateNextDocument"
            class="px-3 h-9 text-sm font-medium text-gray-700 bg-white rounded-lg border border-gray-300 hover:bg-gray-100 hover:text-blue-700 focus:z-10 focus:ring-2 focus:ring-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-150"
             aria-label="Document suivant"
          >
            Doc suiv.
          </button>
        </div>


        <div class="relative pdf-canvas-container mb-3" ref="canvasContainerElement">
          <div v-if="isRenderingPage" class="absolute inset-0 bg-white bg-opacity-70 flex items-center justify-center z-20 backdrop-blur-sm rounded">
                <span class="text-base font-medium text-blue-700 animate-pulse">Rendu page {{ renderingPageInfo }}...</span>
          </div>
          <canvas ref="pdfCanvasElement" class="border-2 border-gray-300 block mx-auto max-w-full h-auto shadow-md rounded" :class="{'opacity-50': isRenderingPage}"></canvas>

          <div
            v-for="(signature) in visibleSignaturesOnPage"
            :key="`static-${signature.uniqueId}`"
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
        </div>

        <div class="flex items-center justify-center my-3 w-full sm:w-3/4 md:w-2/3 lg:w-3/4 mx-auto">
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
          <span class="text-sm text-gray-700 mx-4" aria-live="polite">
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
      </div>

      <div class="lg:col-span-2">
        <div class="p-4 bg-gray-50 rounded-lg border border-gray-200 shadow-sm">
          <h3 class="text-lg font-semibold mb-2 text-gray-800">1. Placer une signature</h3>
          <p class="text-sm mb-4 text-gray-600">
            Touchez/Cliquez et déplacez une boîte ci-dessous sur le document à gauche.
          </p>
          <div v-if="!availableSignatories || availableSignatories.length === 0" class="mt-2 p-3 bg-blue-50 rounded-md text-blue-700 text-sm border border-blue-200">
            Tous les signataires ont été placés sur ce document.
          </div>

          <div v-if="totalSignatories === 0" class="mt-2 p-3 bg-yellow-100 rounded-md text-yellow-800 text-sm border border-yellow-200">
            Aucun signataire n'a été fourni pour ce processus.
          </div>


          <div class="space-y-2 mt-2 signatory-source-list">
             <div
               v-for="signatory in availableSignatories"
               :key="signatory.email"
               :ref="'draggableSignatoryDiv-' + signatory.email"
               class="signatory-draggable-source no-select flex flex-col justify-center items-center p-2 border rounded-md shadow-sm cursor-grab active:cursor-grabbing bg-white"
               :style="{
                   backgroundColor: getSignatoryColorStyle(signatory.email, 0.2),
                   borderColor: getSignatoryColorStyle(signatory.email, 0.6),
                   width: `${SIGNATURE_BOX_DIMENSIONS.width}px`,
                   height: `${SIGNATURE_BOX_DIMENSIONS.height}px`,
                   'touch-action': 'none',
               }"
               @pointerdown="handlePointerDown($event, signatory)"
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

        <div class="bg-gray-50 border border-gray-200 rounded-lg mt-6 p-4 shadow-sm">
          <h3 class="text-lg font-semibold mb-2 text-gray-800">
            Signatures placées
          </h3>
          <p class="text-xs text-gray-500 mb-3 italic">
            Document actuel : {{ signaturesForCurrentDocument.length }} / {{ totalSignatories }}
          </p>
          <div v-if="signaturesForCurrentDocument.length === 0 && totalSignatories > 0" class="text-sm text-gray-500">
            Aucune signature placée pour ce document. Glissez un signataire depuis la liste ci-dessus.
          </div>
           <transition-group name="list-transition" tag="div" class="space-y-2">
             <div
                v-for="(signature) in signaturesForCurrentDocument"
                :key="`placed-list-${signature.uniqueId}`"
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
         xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5"
         :stroke="getSignatoryColorStyle(currentlyDraggedSignatory?.email || '', 1)" class="size-5 mb-1 flex-shrink-0">
         <path stroke-linecap="round" stroke-linejoin="round" d="M15.042 21.672 13.684 16.6m0 0-2.51 2.225.569-9.47 5.227 7.917-3.286-.672Zm-7.518-.267A8.25 8.25 0 1 1 20.25 10.5M8.288 14.212A5.25 5.25 0 1 1 17.25 10.5" />
       </svg>
       <span class="text-xs font-semibold truncate px-1 text-center text-gray-900 block w-full">
           {{ currentlyDraggedSignatory?.nom }} {{ currentlyDraggedSignatory?.prenom }}
       </span>
       <span class="text-xs text-gray-600 truncate px-1 text-center block w-full">
           ({{ currentlyDraggedSignatory?.email }})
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
   // The check below is likely causing the issue, as workerSrc expects a URL string.
   // PDF.js might handle the object internally in newer versions or specific builds,
   // but typically it needs the path. Let's assume this setup works for the user's env.
   if (typeof pdfjsLib.GlobalWorkerOptions.workerSrc !== 'string') {
       // Re-setting it might be redundant if it's already set, but harmless.
       pdfjsLib.GlobalWorkerOptions.workerSrc = window.pdfjsWorker;
   }
}

const SIGNATURE_BOX_DIMENSIONS = { width: 150, height: 60 };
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
  emits: ['signature-positions', 'error-occurred'],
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
      signatoryColorCache: {},
      isDraggingActive: false,
      currentlyDraggedSignatory: null,
      dragStartOffset: { x: 0, y: 0 },
      ghostElementStyle: {
          position: 'fixed', left: '-9999px', top: '-9999px',
          width: `${SIGNATURE_BOX_DIMENSIONS.width}px`, height: `${SIGNATURE_BOX_DIMENSIONS.height}px`,
          backgroundColor: 'rgba(255, 255, 255, 0.9)', borderColor: 'blue',
          borderWidth: '2px', borderStyle: 'dashed', borderRadius: '0.375rem',
          boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
          zIndex: 1000, pointerEvents: 'none', cursor: 'grabbing',
          transition: 'opacity 0.1s ease-out', opacity: 0,
      },
      activePointerId: null,
    };
  },
  computed: {
    SIGNATURE_BOX_DIMENSIONS() { return SIGNATURE_BOX_DIMENSIONS; },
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
    visibleSignaturesOnPage() { return this.signaturesForCurrentDocument.filter(sig => sig.page === this.currentPageNumber); },
    availableSignatories() {
        if (!this.currentDocument) return [];
        const placedEmails = new Set(this.signaturesForCurrentDocument.map(sig => sig.email));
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
                   this.reinitializeOnDocumentsChange();
               }
          },
      },
  },
  methods: {
    handleError(message, context = "General") {
        this.$emit('error-occurred', { context, message });
        this.isLoadingDocument = false;
        this.isRenderingPage = false;
    },
    initializeFirstDocument() {
        if (this.totalDocuments > 0) {
           this.loadDocumentByIndex(0);
        }
    },
    reinitializeOnDocumentsChange() {
        if (this.totalDocuments > 0) {
            let targetIndex = (this.currentDocumentInternalIndex >= 0 && this.currentDocumentInternalIndex < this.totalDocuments)
                              ? this.currentDocumentInternalIndex
                              : 0;
            this.loadDocumentByIndex(targetIndex);
        } else {
            this.cleanUpCurrentPdfResources();
            this.allPlacedSignatures = {};
            this.notifySignatureUpdate();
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
        this.cleanUpCurrentPdfResources();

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

             await this.renderPdfPage(1);

        } catch (error) {
             this.cleanUpCurrentPdfResources();
             this.handleError(`Failed to load document ${documentData.docId}: ${error.message}`, "Document Loading");
        } finally {
             this.isLoadingDocument = false;
        }
    },

    async renderPdfPage(pageNumber) {
       if (this.isRenderingPage || !this.pdfDocumentInstance?.getPage || !this.pdfCanvasContext) {
            return;
       }
       if (pageNumber < 1 || pageNumber > this.totalPageCount) {
            return;
       }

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

    previousPage() {
        if (this.canNavigatePreviousPage) {
             this.renderPdfPage(this.currentPageNumber - 1);
        }
    },
    nextPage() {
        if (this.canNavigateNextPage) {
             this.renderPdfPage(this.currentPageNumber + 1);
        }
    },
    previousDocument() {
        if (this.canNavigatePreviousDocument) {
             this.loadDocumentByIndex(this.currentDocumentInternalIndex - 1);
        }
    },
    nextDocument() {
        if (this.canNavigateNextDocument) {
             this.loadDocumentByIndex(this.currentDocumentInternalIndex + 1);
        }
    },

    getSignatureIndexInDocument(uniqueId) { return this.signaturesForCurrentDocument.findIndex(sig => sig.uniqueId === uniqueId); },
    hashCode(str) { let hash = 0; if (!str || str.length === 0) return hash; for (let i = 0; i < str.length; i++) { const char = str.charCodeAt(i); hash = ((hash << 5) - hash) + char; hash = hash & hash; } return Math.abs(hash); },
    getSignatoryColorStyle(email, opacity = 1) { if (!email) return `hsla(0, 0%, 70%, ${opacity})`; const cacheKey = `${email}-${opacity}`; if (this.signatoryColorCache[cacheKey]) { return this.signatoryColorCache[cacheKey]; } const baseKey = `${email}_base_hsl`; if (!this.signatoryColorCache[baseKey]) { const hash = this.hashCode(email); const hue = hash % 360; const saturation = 60 + (hash % 31); const lightness = 45 + (hash % 16); this.signatoryColorCache[baseKey] = { h: hue, s: saturation, l: lightness }; } const base = this.signatoryColorCache[baseKey]; const color = `hsla(${base.h}, ${base.s}%, ${base.l}%, ${opacity})`; this.signatoryColorCache[cacheKey] = color; return color; },

    handlePointerDown(event, signatory) {
      if (!event.isPrimary || this.isDraggingActive || this.isLoadingDocument || this.isRenderingPage) { return; }
      const docId = this.currentDocument?.docId;
      if (!docId || this.signaturesForCurrentDocument.some(sig => sig.email === signatory.email)) {
           const sourceElement = event.currentTarget;
           if (sourceElement) { sourceElement.classList.add('shake'); setTimeout(() => sourceElement.classList.remove('shake'), 500); }
           return;
      }
      event.preventDefault();
      this.currentlyDraggedSignatory = { ...signatory }; this.isDraggingActive = true; this.activePointerId = event.pointerId;
      const sourceElement = event.currentTarget; const sourceRect = sourceElement.getBoundingClientRect();
      this.dragStartOffset = { x: event.clientX - sourceRect.left, y: event.clientY - sourceRect.top };
      const initialGhostX = event.clientX - this.dragStartOffset.x; const initialGhostY = event.clientY - this.dragStartOffset.y;
      this.ghostElementStyle = {
          ...this.ghostElementStyle, left: `${initialGhostX}px`, top: `${initialGhostY}px`,
          opacity: 1, cursor: 'grabbing', backgroundColor: this.getSignatoryColorStyle(signatory.email, 0.8), borderColor: this.getSignatoryColorStyle(signatory.email, 1),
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
           if (originalDraggable && typeof originalDraggable.releasePointerCapture === 'function') { originalDraggable.releasePointerCapture(this.activePointerId); }
           else { const fallbackElement = this.$refs[`draggableSignatoryDiv-${this.currentlyDraggedSignatory?.email}`]; if (fallbackElement instanceof HTMLElement) { fallbackElement.releasePointerCapture(this.activePointerId); } }
      } catch (e) { /* Ignore */ }

      const ghostElement = this.$refs.ghostDraggableElement; const canvasElement = this.$refs.pdfCanvasElement; const canvasContainer = this.$refs.canvasContainerElement;
      if (ghostElement && canvasElement && canvasContainer instanceof HTMLElement && this.currentlyDraggedSignatory) {
          const ghostRect = ghostElement.getBoundingClientRect(); const containerRect = canvasContainer.getBoundingClientRect();
          const isOverlapping = !( ghostRect.right < containerRect.left + PLACEMENT_BOUNDS_TOLERANCE || ghostRect.left > containerRect.right - PLACEMENT_BOUNDS_TOLERANCE || ghostRect.bottom < containerRect.top + PLACEMENT_BOUNDS_TOLERANCE || ghostRect.top > containerRect.bottom - PLACEMENT_BOUNDS_TOLERANCE );
          if (isOverlapping) {
              const canvasRect = canvasElement.getBoundingClientRect();
              let relativeX = ghostRect.left - canvasRect.left; let relativeY = ghostRect.top - canvasRect.top;
              relativeX = Math.max(0, Math.min(relativeX, canvasRect.width - SIGNATURE_BOX_DIMENSIONS.width));
              relativeY = Math.max(0, Math.min(relativeY, canvasRect.height - SIGNATURE_BOX_DIMENSIONS.height));
              this.addSignatureAtPosition(this.currentlyDraggedSignatory, relativeX, relativeY);
          }
      }
      this.resetDragState();
    },
    cancelActiveDrag() {
       if (this.isDraggingActive) {
           try { const originalDraggable = this.$refs[`draggableSignatoryDiv-${this.currentlyDraggedSignatory?.email}`]; if (originalDraggable instanceof HTMLElement) { originalDraggable.releasePointerCapture(this.activePointerId); } } catch (e) { /* Ignore */ }
           this.resetDragState();
       }
    },
    resetDragState() {
       this.isDraggingActive = false; this.currentlyDraggedSignatory = null; this.dragStartOffset = { x: 0, y: 0 };
       this.ghostElementStyle.opacity = 0; this.ghostElementStyle.left = '-9999px'; this.ghostElementStyle.top = '-9999px';
       this.activePointerId = null; this.cleanUpPointerListeners();
    },
    cleanUpPointerListeners() {
      window.removeEventListener("pointermove", this.handlePointerMove); window.removeEventListener("pointerup", this.handlePointerUp); window.removeEventListener("pointercancel", this.handlePointerUp);
    },

     addSignatureAtPosition(signatory, displayX, displayY) {
        const canvas = this.$refs.pdfCanvasElement;
        if (!signatory?.email || !this.currentDocument || !this.pdfDocumentInstance || !(canvas instanceof HTMLCanvasElement) || canvas.width <= 1) {
             this.handleError("Cannot add signature due to missing prerequisites.", "Signature Placement");
            return;
         }
         const docId = this.currentDocument.docId;
         if (this.signaturesForCurrentDocument.some(sig => sig.email === signatory.email)) {
              this.handleError(`${signatory.nom || signatory.email} already has a signature placed on this document.`, "Signature Placement");
             return;
         }

         try {
              const pageHeightCss = canvas.height;
              const sigHeightCss = SIGNATURE_BOX_DIMENSIONS.height;

              const pdfX_raw = displayX / this.currentRenderScale;
              const pdfY_raw = (pageHeightCss - displayY - sigHeightCss) / this.currentRenderScale;

              let finalPdfX = pdfX_raw;
              if (finalPdfX < 0 && finalPdfX > NEGATIVE_COORDINATE_CLAMP_THRESHOLD) { finalPdfX = 0; }
              else if (finalPdfX < NEGATIVE_COORDINATE_CLAMP_THRESHOLD) { throw new Error(`Calculated PDF X coordinate (${finalPdfX.toFixed(1)}) is out of bounds.`); }

              let finalPdfY = pdfY_raw;
              if (finalPdfY < 0 && finalPdfY > NEGATIVE_COORDINATE_CLAMP_THRESHOLD) { finalPdfY = 0; }
               else if (finalPdfY < NEGATIVE_COORDINATE_CLAMP_THRESHOLD) { throw new Error(`Calculated PDF Y coordinate (${finalPdfY.toFixed(1)}) is out of bounds.`); }


              const storedPdfX = Math.round(finalPdfX);
              const storedPdfY = Math.round(finalPdfY);


              if(storedPdfX < 0 || storedPdfY < 0) { throw new Error(`Stored PDF coordinates negative (X: ${storedPdfX}, Y: ${storedPdfY}).`); }

              const signatureData = {
                  uniqueId: `${docId}-${signatory.email}-${Date.now()}`, docId, email: signatory.email,
                  nom: signatory.nom || '', prenom: signatory.prenom || '', mobile: signatory.mobile || '',
                  page: this.currentPageNumber, pdfX: storedPdfX, pdfY: storedPdfY,
                  displayX: parseFloat(displayX.toFixed(2)), displayY: parseFloat(displayY.toFixed(2)),
                   pdfWidth: Math.round(SIGNATURE_BOX_DIMENSIONS.width / this.currentRenderScale),
                   pdfHeight: Math.round(SIGNATURE_BOX_DIMENSIONS.height / this.currentRenderScale),
              };

              const currentSignatures = this.allPlacedSignatures[docId] || [];
              const updatedSignatures = [...currentSignatures, signatureData];
              this.allPlacedSignatures = { ...this.allPlacedSignatures, [docId]: updatedSignatures };

              this.notifySignatureUpdate();

          } catch (error) {
                this.handleError(`Failed to calculate/add signature: ${error.message}`, "Signature Placement Calculation");
          }
    },
    removePlacedSignature(signatureToRemove) {
       if (!signatureToRemove?.uniqueId || !signatureToRemove?.docId) return;
       const { docId, uniqueId } = signatureToRemove; const currentSignatures = this.allPlacedSignatures[docId] || [];
       const updatedSignatures = currentSignatures.filter(sig => sig.uniqueId !== uniqueId);
       if (updatedSignatures.length < currentSignatures.length) {
           const newAllSignatures = { ...this.allPlacedSignatures };
           if (updatedSignatures.length === 0) { delete newAllSignatures[docId]; } else { newAllSignatures[docId] = updatedSignatures; }
           this.allPlacedSignatures = newAllSignatures; this.notifySignatureUpdate();
       }
     },

     notifySignatureUpdate() {
        this.$emit("signature-positions", JSON.parse(JSON.stringify(this.allPlacedSignatures)));
     },
  },
});
</script>

<style scoped>
.no-select {
  user-select: none;
  -webkit-user-select: none;
  -moz-user-select: none;
  -ms-user-select: none;
}

.signature-placement-container {
  position: relative;
  overflow-x: hidden;
}

.pdf-canvas-container {
  position: relative;
  width: fit-content;
  margin-left: auto;
  margin-right: auto;
}

canvas {
    display: block;
    max-width: 100%;
    height: auto;
    background-color: #fff;
}

.signature-visual {
  position: absolute;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.2);
  border-width: 1px;
  border-style: solid;
  cursor: default;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  overflow: hidden;
  padding: 4px;
  z-index: 10;
  box-sizing: border-box;
  border-radius: 0.25rem;
  background-clip: padding-box;
}

.signatory-draggable-source {
  box-sizing: border-box;
  position: relative;
  transition: transform 0.1s ease-in-out, box-shadow 0.1s ease-in-out;
  overflow: hidden;
}
.signatory-draggable-source:active {
  transform: scale(1.05);
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
  z-index: 20;
  cursor: grabbing !important;
}

.signatory-draggable-ghost {
  box-sizing: border-box;
}

button:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.list-transition-item {
  transition: all 0.3s cubic-bezier(0.55, 0, 0.1, 1);
}
.list-transition-enter-from,
.list-transition-leave-to {
  opacity: 0;
  transform: translateX(30px) scale(0.95);
}
.list-transition-leave-active {
  position: absolute;
  width: calc(100% - 2rem);
}

@keyframes shake {
  0%, 100% { transform: translateX(0); }
  25% { transform: translateX(-4px); }
  50% { transform: translateX(4px); }
  75% { transform: translateX(-4px); }
}
.shake {
  animation: shake 0.35s cubic-bezier(.36,.07,.19,.97) both;
}
</style>