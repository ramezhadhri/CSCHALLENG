<template>
  <div class="signature-placement-container">
    <div class="px-20 grid grid-cols-6 gap-4">
      <div class="block col-span-4">
        <div class="flex justify-between items-center mb-2 w-full md:w-2/3">
          <button
            @click="prevDocument"
            :disabled="!canGoPrevDoc"
            class="px-3 h-8 mr-2 text-sm font-medium text-gray-700 bg-white rounded-lg border border-gray-300 hover:bg-gray-100 hover:text-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
            aria-label="Document précédent"
          >
            Doc préc.
          </button>
          <div class="flex-grow text-center">
            <h2 v-if="currentDocument" class="text-lg font-medium">
              Document : ({{ currentDocumentIndex + 1 }} / {{ documents.length }})
            </h2>
            <div v-else-if="isLoadingDocument">
                 <span class="text-sm text-blue-600">Chargement document...</span>
            </div>
            <div v-else>
              <span class="text-red-500">Aucun document chargé.</span>
            </div>
          </div>
          <button
            @click="nextDocument"
            :disabled="!canGoNextDoc"
            class="px-3 h-8 ml-2 text-sm font-medium text-gray-700 bg-white rounded-lg border border-gray-300 hover:bg-gray-100 hover:text-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
             aria-label="Document suivant"
          >
            Doc suiv.
          </button>
        </div>

        <div class="relative pdf-canvas-container mb-2 " ref="canvasContainerRef">
          <div v-if="isRendering" class="absolute inset-0 bg-gray-200 bg-opacity-50 flex items-center justify-center z-20">
                <span class="text-lg font-medium text-blue-700">Rendu page {{ renderingPageInfo }}...</span>
          </div>
          <canvas ref="canvasRef" class="border border-black border-2 block mx-0" :class="{'opacity-50': isRendering}"></canvas>

          <div
            v-for="(signature) in visibleSignatureDivs"
            :key="`static-${signature.uniqueId}`"
            class="signature-div no-select"
            :style="{
              left: signature.displayX + 'px',
              top: signature.displayY + 'px',
              backgroundColor: getSignatoryColor(signature.email, 0.8),
              borderColor: getSignatoryColor(signature.email, 1),
            }"
          >
            <span class="text-xs truncate px-1 font-semibold">
              {{ signature.nom }} {{ signature.prenom }}
            </span>
            <span class="text-xs text-gray-600 truncate px-1">
              {{ signature.email }}
            </span>
            <span
              class="absolute top-0 right-1 text-xs font-bold"
              :style="{ color: getSignatoryColor(signature.email, 1) }"
            >
               {{ getGlobalSignatureIndex(signature.uniqueId) + 1 }}
            </span>
          </div>
        </div>

        <div class="flex items-center justify-center my-2 w-full md:w-2/3 mx-auto">
          <button
            @click="prevPage"
            :disabled="!canGoPrevPage"
            class="flex items-center justify-center px-3 h-8 disabled:opacity-50 disabled:cursor-not-allowed"
            aria-label="Page précédente"
          >
             <svg class="w-6 h-6 text-gray-800" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
              <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m17 16-4-4 4-4m-6 8-4-4 4-4"/>
            </svg>
          </button>
          <span class="text-sm text-gray-700 mx-4" aria-live="polite">
            Page
            <span class="font-semibold text-gray-900">{{ currentPage }}</span>
            sur
            <span class="font-semibold text-gray-900">{{ totalPages }}</span>
          </span>
          <button
            @click="nextPage"
            :disabled="!canGoNextPage"
            class="flex items-center justify-center px-3 h-8 disabled:opacity-50 disabled:cursor-not-allowed"
            aria-label="Page suivante"
          >
            <svg class="w-6 h-6 text-gray-800" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
              <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m7 16 4-4-4-4m6 8 4-4-4-4"/>
            </svg>
          </button>
        </div>
      </div>

      <div class="signataires-view col-span-2">
        <div class="mt-6 p-4 bg-gray-100 rounded-md">
          <h3 class="text-lg font-semibold mb-2">1. Placer une signature :</h3>
          <p class="text-sm mb-3">
            Cliquez et déplacez la boîte du signataire sur le document.
          </p>
          <div v-if="!signataireView || signataireView.length === 0" class="mt-2 p-3 bg-yellow-100 rounded-md text-yellow-800 text-sm">
            Aucun signataire fourni.
          </div>

          <div class="space-y-2 mt-2 signatory-source-list">
             <div
               v-for="signataire in signataireView"
               :key="signataire.email"
               :ref="'draggableSignatoryDiv-' + signataire.email"
               class="signatory-draggable-source no-select flex flex-col justify-center items-center p-2 border rounded shadow cursor-grab"
               :style="{
                   backgroundColor: getSignatoryColor(signataire.email, 0.3),
                   borderColor: getSignatoryColor(signataire.email, 0.8),
                   width: `${SIGNATURE_BOX_WIDTH}px`,
                   height: `${SIGNATURE_BOX_HEIGHT}px`,
               }"
               @mousedown.left="startDragSignatory($event, signataire)"
               @dragstart.prevent
               draggable="false"
             >
                <svg
                   xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5"
                   :stroke="getSignatoryColor(signataire.email, 1)" class="size-4 pointer-events-none">
                   <path stroke-linecap="round" stroke-linejoin="round" d="M15.042 21.672 13.684 16.6m0 0-2.51 2.225.569-9.47 5.227 7.917-3.286-.672Zm-7.518-.267A8.25 8.25 0 1 1 20.25 10.5M8.288 14.212A5.25 5.25 0 1 1 17.25 10.5" />
                </svg>
                <span class="text-xs font-semibold truncate px-1 text-center pointer-events-none">
                   {{ signataire.nom }} {{ signataire.prenom }}
                 </span>
                 <span class="text-xs text-gray-600 truncate px-1 text-center pointer-events-none">
                   ({{ signataire.email }})
                 </span>
             </div>
          </div>
        </div>

        <div class="bg-gray-100 border rounded mt-6 p-4">
          <h3 class="text-lg font-semibold mb-2">
            Signatures placées (Doc actuel) :
          </h3>
          <p class="text-xs text-gray-500 mb-2 italic">
            Total: {{ currentDocumentSignatures.length }}
          </p>
          <div v-if="currentDocumentSignatures.length === 0" class="text-sm text-gray-500">
            Aucune signature placée pour ce document.
          </div>
           <transition-group name="list" tag="div">
             <div
                v-for="(signature) in currentDocumentSignatures"
                :key="`placed-list-${signature.uniqueId}`"
                class="list-item border rounded p-2 mb-2 bg-white shadow flex justify-between items-center"
                :style="{ borderLeft: `5px solid ${getSignatoryColor(signature.email, 1)}`}"
              >
               <div class="mx-2 text-sm flex-grow">
                 <p class="font-semibold">
                    <span class="font-bold mr-1">{{ getGlobalSignatureIndex(signature.uniqueId) + 1 }}.</span>
                    {{ signature.nom }} {{ signature.prenom }}
                 </p>
                  <p class="text-xs text-gray-500 break-all">
                    {{ signature.email }}
                  </p>
                 <p>Page : {{ signature.page }}</p>
               </div>
               <button
                 @click="removeSignature(signature)"
                 class="px-2 py-1 text-xs text-white bg-red-500 rounded hover:bg-red-600 ml-2 flex-shrink-0"
                  aria-label="Supprimer cette signature"
               >
                 Supprimer
               </button>
             </div>
          </transition-group>
        </div>
      </div>

    </div>


    <div
      v-if="isDragging"
      ref="ghostDraggableDiv"
      class="signatory-draggable-ghost no-select flex flex-col justify-center items-center p-2 border-2 border-dashed rounded shadow-xl"
      :style="ghostDivStyle"
      aria-hidden="true"
    >
       <svg
         xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5"
         :stroke="getSignatoryColor(draggingSignatory?.email || '', 1)" class="size-5 mb-1">
         <path stroke-linecap="round" stroke-linejoin="round" d="M15.042 21.672 13.684 16.6m0 0-2.51 2.225.569-9.47 5.227 7.917-3.286-.672Zm-7.518-.267A8.25 8.25 0 1 1 20.25 10.5M8.288 14.212A5.25 5.25 0 1 1 17.25 10.5" />
       </svg>
       <span class="text-xs font-semibold truncate px-1 text-center">
           {{ draggingSignatory?.nom }} {{ draggingSignatory?.prenom }}
       </span>
       <span class="text-xs text-gray-600 truncate px-1 text-center">
           ({{ draggingSignatory?.email }})
       </span>
    </div>
  </div>
</template>

<script>
import { markRaw } from "vue";
import * as pdfjsLib from "pdfjs-dist/legacy/build/pdf";
import * as PdfWorker from 'pdfjs-dist/legacy/build/pdf.worker.mjs';

if (typeof window !== 'undefined' && !window.pdfjsWorker) {
  window.pdfjsWorker = PdfWorker;
}

const SIGNATURE_BOX_WIDTH = 150;
const SIGNATURE_BOX_HEIGHT = 70; // Using the slightly taller box
const PDF_RENDER_SCALE = 0.75;
const BOUNDARY_TOLERANCE = 5;
const NEGATIVE_COORD_CLAMP_THRESHOLD = -5; // Threshold for clamping negative coords to 0

export default {
  name: 'SignaturePlacement',
  props: {
     documents: {
        type: Array, required: true, default: () => [],
        validator: (docs) => Array.isArray(docs) && docs.every(doc => doc && typeof doc.docId === 'string' && typeof doc.docBase64 === 'string'),
    },
    signataires: {
        type: Array, default: () => [],
        validator: (sigs) => Array.isArray(sigs)
    },
  },
  data() {
    return {
      currentDocumentIndex: -1,
      pdf: null,
      totalPages: 0,
      currentPage: 1,
      isLoadingDocument: false,
      isRendering: false,
      renderingPageInfo: '',
      canvas: null,
      ctx: null,
      scale: PDF_RENDER_SCALE,
      signataireView: [],
      signaturePositions: {},
      signatoryColors: {},
      isDragging: false,
      draggingSignatory: null,
      dragOffsetX: 0,
      dragOffsetY: 0,
      ghostDivStyle: {
          position: 'fixed', left: '0px', top: '0px',
          width: `${SIGNATURE_BOX_WIDTH}px`, height: `${SIGNATURE_BOX_HEIGHT}px`,
          backgroundColor: 'rgba(255, 255, 255, 0.8)', borderColor: 'blue',
          borderWidth: '2px', borderStyle: 'dashed', borderRadius: '0.375rem',
          boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
          zIndex: 1000, pointerEvents: 'none', cursor: 'grabbing',
          transition: 'none', opacity: 0,
      },
    };
  },
  computed: {
    SIGNATURE_BOX_WIDTH() { return SIGNATURE_BOX_WIDTH; },
    SIGNATURE_BOX_HEIGHT() { return SIGNATURE_BOX_HEIGHT; },
    currentDocument() {
      if (this.currentDocumentIndex >= 0 && this.currentDocumentIndex < this.documents.length) {
        return this.documents[this.currentDocumentIndex];
      } return null;
    },
    currentDocumentSignatures() {
      return this.signaturePositions[this.currentDocument?.docId] || [];
    },
    visibleSignatureDivs() {
      return this.currentDocumentSignatures.filter(sig => sig.page === this.currentPage);
    },
    canGoPrevPage() {
        return this.currentDocument && this.currentPage > 1 && !this.isRendering && !this.isLoadingDocument;
    },
    canGoNextPage() {
        return this.currentDocument && this.currentPage < this.totalPages && !this.isRendering && !this.isLoadingDocument;
    },
     canGoPrevDoc() {
        return this.currentDocumentIndex > 0 && !this.isLoadingDocument;
    },
    canGoNextDoc() {
        return this.currentDocumentIndex < this.documents.length - 1 && !this.isLoadingDocument;
    },
  },
  mounted() {
    this.canvas = this.$refs.canvasRef;
    if (!this.canvas) { console.error("Canvas ref not found!"); return; }
    this.ctx = this.canvas.getContext('2d');
    this.loadSignataires();
    if (this.documents?.length > 0) {
       this.loadDocumentByIndex(0);
    } else { console.warn("No initial documents."); }
    window.addEventListener('mouseup', this.handlePotentialDragEnd, { passive: true });
  },
  beforeUnmount() {
    this.cleanupPdfState();
    window.removeEventListener("mousemove", this.dragSignatory);
    window.removeEventListener("mouseup", this.stopDragSignatory);
    window.removeEventListener('mouseup', this.handlePotentialDragEnd);
  },
 watch: {
      signataires: {
          handler(newSigs, oldSigs) {
              if (JSON.stringify(newSigs) !== JSON.stringify(oldSigs)) {
                 this.loadSignataires();
              }
          }, deep: true
      },
      documents: {
          handler(newDocs, oldDocs) {
              if (JSON.stringify(newDocs) !== JSON.stringify(oldDocs)) {
                 if (newDocs?.length > 0) {
                     let targetIndex = (this.currentDocumentIndex >= 0 && this.currentDocumentIndex < newDocs.length) ? this.currentDocumentIndex : 0;
                     this.loadDocumentByIndex(targetIndex);
                 } else {
                     this.cleanupPdfState();
                     this.signaturePositions = {};
                 }
              }
          }, deep: true
      },
  },
  methods: {
    cleanupPdfState() {
        this.destroyCurrentPdf(); this.clearCanvas();
        this.currentDocumentIndex = -1; this.currentPage = 1; this.totalPages = 0;
        this.isLoadingDocument = false; this.isRendering = false; this.renderingPageInfo = '';
        if (this.isDragging) { this.cancelDrag(); }
    },
    clearCanvas() {
        if (this.ctx && this.canvas) {
            this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        }
    },
    getGlobalSignatureIndex(uniqueId) {
      return this.currentDocumentSignatures.findIndex(sig => sig.uniqueId === uniqueId);
    },
    hashCode(str) {
        let hash = 0;
        for (let i = 0; i < str.length; i++) { hash = str.charCodeAt(i) + ((hash << 5) - hash); hash = hash & hash; } return hash;
     },
    getSignatoryColor(email, opacity = 1) {
      if (!email) return `rgba(150, 150, 150, ${opacity})`;
      const cacheKey = `${email}-${opacity}`;
      if (this.signatoryColors[cacheKey]) { return this.signatoryColors[cacheKey]; }
      const baseKey = `${email}_base`;
      if (!this.signatoryColors[baseKey]) { const hash = this.hashCode(email); const hue = Math.abs(hash % 360); this.signatoryColors[baseKey] = { h: hue, s: 70, l: 55 }; }
      const base = this.signatoryColors[baseKey]; const color = `hsla(${base.h}, ${base.s}%, ${base.l}%, ${opacity})`;
      this.signatoryColors[cacheKey] = color; return color;
    },
    destroyCurrentPdf() {
        if (this.pdf && typeof this.pdf.destroy === 'function') { try { this.pdf.destroy(); } catch (e) { console.error("Error destroying PDF:", e); } } this.pdf = null;
    },
    async loadDocumentByIndex(index) {
        if (this.isLoadingDocument) { return; }
        if (this.currentDocumentIndex === index && this.pdf) { return; }
        this.isLoadingDocument = true; this.cleanupPdfState();
        const docData = this.documents?.[index];
        if (!docData?.docId || !docData?.docBase64) { this.isLoadingDocument = false; alert(`Invalid doc data index ${index}.`); return; }
        try {
             const pdfDataUint8 = Uint8Array.from(atob(docData.docBase64), c => c.charCodeAt(0));
             if (typeof window !== 'undefined' && !window.pdfjsWorker) { window.pdfjsWorker = PdfWorker; }
             const loadingTask = pdfjsLib.getDocument({ data: pdfDataUint8 });
             const loadedPdf = await loadingTask.promise;
             if (!loadedPdf?.numPages || typeof loadedPdf.getPage !== 'function') { throw new Error("Invalid PDF object."); }
             this.pdf = markRaw(loadedPdf);
             this.totalPages = loadedPdf.numPages; this.currentPage = 1; this.currentDocumentIndex = index;
             await this.renderPage(1);
        } catch (error) { console.error(`Error load doc ${docData?.docId}:`, error); this.cleanupPdfState(); alert(`ERREUR load doc ${docData?.docId}.`); }
        finally { this.isLoadingDocument = false; }
    },
    async renderPage(pageNumber) {
       if (this.isRendering) { return; }
       if (!this.pdf?.getPage) { alert("PDF not ready."); return; }
       if (pageNumber < 1 || pageNumber > this.totalPages) { console.error(`Invalid page ${pageNumber}.`); return; }
       this.isRendering = true; this.renderingPageInfo = `${pageNumber}/${this.totalPages}`;
       try {
           const page = await this.pdf.getPage(pageNumber); if (!page) throw new Error("Page error.");
           const viewport = page.getViewport({ scale: this.scale }); if (!this.ctx || !this.canvas) throw new Error("Canvas error!");
           this.clearCanvas(); this.canvas.height = viewport.height; this.canvas.width = viewport.width;
           const renderContext = { canvasContext: this.ctx, viewport: viewport };
           await page.render(renderContext).promise;
           this.currentPage = pageNumber;
       } catch (error) { console.error(`Error render page ${pageNumber}:`, error); alert(`ERREUR rendu page ${pageNumber}.`); }
       finally { this.isRendering = false; this.renderingPageInfo = ''; }
    },
    prevPage() { if (this.canGoPrevPage) this.renderPage(this.currentPage - 1); },
    nextPage() { if (this.canGoNextPage) this.renderPage(this.currentPage + 1); },
    prevDocument() { if (this.canGoPrevDoc) this.loadDocumentByIndex(this.currentDocumentIndex - 1); },
    nextDocument() { if (this.canGoNextDoc) this.loadDocumentByIndex(this.currentDocumentIndex + 1); },
    loadSignataires() {
      this.signatoryColors = {};
      if (this.signataires?.length > 0) { this.signataireView = this.signataires.filter(s => s && s.email); }
      else { this.signataireView = []; }
    },
    startDragSignatory(event, signatory) {
        if (event.button !== 0) return;
        event.preventDefault();
        if (!this.currentDocument || this.isDragging || this.isLoadingDocument || this.isRendering) { return; }
        const docId = this.currentDocument.docId;
        if (this.currentDocumentSignatures.some(sig => sig.email === signatory.email)) { alert(`${signatory.nom || signatory.email} déjà signé.`); return; }
        this.draggingSignatory = { ...signatory }; this.isDragging = true;
        const sourceRect = event.currentTarget.getBoundingClientRect();
        this.dragOffsetX = event.clientX - sourceRect.left;
        this.dragOffsetY = event.clientY - sourceRect.top;
        const initialGhostX = event.clientX - this.dragOffsetX;
        const initialGhostY = event.clientY - this.dragOffsetY;
        this.ghostDivStyle = { ...this.ghostDivStyle, left: `${initialGhostX}px`, top: `${initialGhostY}px`, opacity: 1, cursor: 'grabbing', backgroundColor: this.getSignatoryColor(signatory.email, 0.7), borderColor: this.getSignatoryColor(signatory.email, 1), };
        window.addEventListener("mousemove", this.dragSignatory, { passive: false });
        window.addEventListener("mouseup", this.stopDragSignatory, { once: true });
    },
    dragSignatory(event) {
        if (!this.isDragging) return; event.preventDefault();
        const newX = event.clientX - this.dragOffsetX; const newY = event.clientY - this.dragOffsetY;
        this.ghostDivStyle.left = `${newX}px`; this.ghostDivStyle.top = `${newY}px`;
    },
    stopDragSignatory(event) {
        if (!this.isDragging || event.button !== 0) { return; }
        window.removeEventListener("mousemove", this.dragSignatory);
        const ghostDiv = this.$refs.ghostDraggableDiv; const canvasEl = this.$refs.canvasRef; const containerEl = this.$refs.canvasContainerRef;
        if (!ghostDiv || !canvasEl || !containerEl || !this.draggingSignatory) { this.cancelDrag(); return; }
        const ghostRect = ghostDiv.getBoundingClientRect(); const canvasRect = canvasEl.getBoundingClientRect();
        const containerRect = containerEl.getBoundingClientRect();
        const overlaps = !(ghostRect.right < containerRect.left || ghostRect.left > containerRect.right || ghostRect.bottom < containerRect.top || ghostRect.top > containerRect.bottom);
        if (overlaps) { const displayX = ghostRect.left - canvasRect.left; const displayY = ghostRect.top - canvasRect.top; this.addSignatureOnDrop(this.draggingSignatory, displayX, displayY); }
        this.resetDragState();
    },
    handlePotentialDragEnd(event) {
         if (this.isDragging && event.button === 0) { this.stopDragSignatory(event); }
    },
    cancelDrag() {
         window.removeEventListener("mousemove", this.dragSignatory); window.removeEventListener("mouseup", this.stopDragSignatory); this.resetDragState();
    },
    resetDragState() {
       this.isDragging = false; this.draggingSignatory = null; this.dragOffsetX = 0; this.dragOffsetY = 0;
       this.ghostDivStyle.opacity = 0;
    },
    addSignatureOnDrop(signatory, displayX, displayY) {
        try {
            if (!signatory?.email || !this.currentDocument || !this.pdf || !this.canvas || this.canvas.width <= 0) { throw new Error("Prerequisites failed."); }
            const docId = this.currentDocument.docId;
            if (this.currentDocumentSignatures.some(sig => sig.email === signatory.email)) { throw new Error(`${signatory.nom || signatory.email} already has a signature.`); }
            const isWithinBounds =
                displayX >= -BOUNDARY_TOLERANCE && displayY >= -BOUNDARY_TOLERANCE &&
                displayX + SIGNATURE_BOX_WIDTH <= this.canvas.width + BOUNDARY_TOLERANCE &&
                displayY + SIGNATURE_BOX_HEIGHT <= this.canvas.height + BOUNDARY_TOLERANCE;
            if (!isWithinBounds) { throw new Error(`Signature placement is out of bounds (Tolerance: ${BOUNDARY_TOLERANCE}px).`); }

            const canvasRect = this.canvas.getBoundingClientRect();
            const scaleX = canvasRect.width > 0 ? this.canvas.width / canvasRect.width : 1;
            const scaleY = canvasRect.height > 0 ? this.canvas.height / canvasRect.height : 1;
            const x_internal_rel = displayX * scaleX;
            const y_internal_rel = displayY * scaleY;
            const pdfX_raw = x_internal_rel / this.scale;
            const pageHeightPdfUnits = this.canvas.height / this.scale;
            const sigHeightPdfUnits = SIGNATURE_BOX_HEIGHT / this.scale;
            const yFromTopPdfUnits = y_internal_rel / this.scale;
            const pdfY_raw = pageHeightPdfUnits - yFromTopPdfUnits - sigHeightPdfUnits;

            let finalPdfX = pdfX_raw;
            if (finalPdfX < 0 && finalPdfX > NEGATIVE_COORD_CLAMP_THRESHOLD) {
                console.log(`[SIG] Clamping negative pdfX (${pdfX_raw.toFixed(2)}) to 0.`);
                finalPdfX = 0;
            }
            let finalPdfY = pdfY_raw;
             if (finalPdfY < 0 && finalPdfY > NEGATIVE_COORD_CLAMP_THRESHOLD) {
                console.log(`[SIG] Clamping negative pdfY (${pdfY_raw.toFixed(2)}) to 0.`);
                 finalPdfY = 0;
             }
            const storedPdfX = Math.round(finalPdfX);
            const storedPdfY = Math.round(finalPdfY);

            console.log(`[SIG] Stored PDF Coords: X=${storedPdfX}, Y=${storedPdfY} (Raw: X=${pdfX_raw.toFixed(2)}, Y=${pdfY_raw.toFixed(2)})`);

            const signatureData = {
                uniqueId: `${docId}-${signatory.email}-${Date.now()}`, docId, email: signatory.email,
                nom: signatory.nom || '', prenom: signatory.prenom || '', page: this.currentPage,
                pdfX: storedPdfX, pdfY: storedPdfY,
                displayX: parseFloat(displayX.toFixed(2)),
                displayY: parseFloat(displayY.toFixed(2))
            };

            const currentSigs = this.signaturePositions[docId] || [];
            const newSigs = [...currentSigs, signatureData];
            this.signaturePositions = { ...this.signaturePositions, [docId]: newSigs };
            this.$emit("signature-positions", { ...this.signaturePositions });

        } catch (error) {
             console.error("Error adding signature on drop:", error);
             alert(`Failed to add signature: ${error.message}`);
        }
    },
    removeSignature(signatureToRemove) {
         if (!signatureToRemove?.uniqueId || !signatureToRemove?.docId) { return; }
         const { docId, uniqueId } = signatureToRemove;
         const currentSigs = this.signaturePositions[docId] || [];
         const updatedSigs = currentSigs.filter(sig => sig.uniqueId !== uniqueId);
         if (updatedSigs.length < currentSigs.length) {
             this.signaturePositions = { ...this.signaturePositions, [docId]: updatedSigs };
             this.$emit("signature-positions", { ...this.signaturePositions });
         } else { console.warn(`ID ${uniqueId} not found.`); }
     },
  },
};
</script>

<style scoped>
.no-select { user-select: none; -webkit-user-select: none; -moz-user-select: none; -ms-user-select: none; }
.signature-placement-container { position: relative; }
.pdf-canvas-container { position: relative; }
.signature-div { width: v-bind(SIGNATURE_BOX_WIDTH + 'px'); height: v-bind(SIGNATURE_BOX_HEIGHT + 'px'); box-shadow: 1px 1px 3px rgba(0, 0, 0, 0.3); border-width: 2px; border-style: solid; cursor: default; display: flex; flex-direction: column; justify-content: center; align-items: center; overflow: hidden; padding: 4px; z-index: 5; position: absolute; box-sizing: border-box; }
.signatory-draggable-source { box-sizing: border-box; position: relative; transition: transform 0.1s ease-in-out, box-shadow 0.1s ease-in-out; }
.signatory-draggable-source:active { cursor: grabbing !important; transform: scale(1.05); box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2); z-index: 10; }
.signatory-draggable-ghost { box-sizing: border-box; }
button:disabled { opacity: 0.6; cursor: not-allowed; }
.list-item { transition: all 0.3s ease; }
.list-enter-from, .list-leave-to { opacity: 0; transform: translateX(30px); }
.list-leave-active { position: absolute; width: calc(100% - 2rem); left: 1rem; }
</style>