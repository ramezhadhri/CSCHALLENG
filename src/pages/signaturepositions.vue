<template>
    <welcomeNav/>
    <div class="signature-positions-page signature-placement-container mx-auto p-4 md:p-6 lg:p-8 bg-gray-100 min-h-screen">
     
      <h1 class="text-2xl font-bold mb-2 text-center text-gray-800">Positionner les Signatures</h1>
      
  
      
      <div v-if="isLoading" class="text-center py-16">
        <div role="status" class="flex flex-col items-center justify-center">
          <svg aria-hidden="true" class="w-12 h-12 text-gray-300 animate-spin fill-blue-600" viewBox="0 0 100 101" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M100 50.5908C100 78.2051 77.6142 100.591 50 100.591C22.3858 100.591 0 78.2051 0 50.5908C0 22.9766 22.3858 0.59082 50 0.59082C77.6142 0.59082 100 22.9766 100 50.5908ZM9.08144 50.5908C9.08144 73.1895 27.4013 91.5094 50 91.5094C72.5987 91.5094 90.9186 73.1895 90.9186 50.5908C90.9186 27.9921 72.5987 9.67226 50 9.67226C27.4013 9.67226 9.08144 27.9921 9.08144 50.5908Z" fill="currentColor"/><path d="M93.9676 39.0409C96.393 38.4038 97.8624 35.9116 97.0079 33.5539C95.2932 28.8227 92.871 24.3692 89.8167 20.348C85.8452 15.1192 80.8826 10.7238 75.2124 7.41289C69.5422 4.10194 63.2754 1.94025 56.7698 1.05124C51.7666 0.367541 46.6976 0.446843 41.7345 1.27873C39.2613 1.69328 37.813 4.19778 38.4501 6.62326C39.0873 9.04874 41.5694 10.4717 44.0505 10.1071C47.8511 9.54855 51.7191 9.52689 55.5402 10.0491C60.8642 10.7766 65.9928 12.5457 70.6331 15.2552C75.2735 17.9648 79.3347 21.5619 82.5849 25.841C84.9175 28.9121 86.7997 32.2913 88.1811 35.8758C89.083 38.2158 91.5421 39.6781 93.9676 39.0409Z" fill="currentFill"/></svg>
          <span class="text-lg font-medium text-blue-700 mt-4">{{ loadingMessage }}</span>
        </div>
      </div>
  
      
       <div v-else-if="errorMessage && !isLoading" class="bg-red-100 border-l-4 border-red-500 text-red-800 p-4 mb-6 rounded-r-md shadow" role="alert">
           <p class="font-bold text-red-900">Erreur</p>
           <p class="text-sm mt-1 break-words">{{ errorMessage }}</p>
           <button @click="loadInitialData" class="mt-3 px-4 py-1.5 text-sm font-medium bg-red-600 hover:bg-red-700 text-white rounded shadow-sm focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500">Réessayer</button>
       </div>
  
       
       <div v-else-if="initialLoadAttempted && !isLoading">
            
            <div v-if="documents.length === 0 && signataires.length === 0 && !errorMessage" class="tc py-10 text-gray-600 bg-white p-6 r-lg border shadow-sm"> <svg xmlns="http://www.w3.org/2000/svg" class="h-12 w-12 mx-auto text-gray-400 mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1"><path stroke-linecap="round" stroke-linejoin="round" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0l5-5m0 0l5 5m-5-5v6" /></svg><p class="font-semibold text-gray-700">Aucune Donnée</p><p class="text-sm mt-1">Transaction non trouvée ou vide.</p></div>
            
            <div v-else class="grid grid-cols-1 lg:grid-cols-6 gap-6">
               
                <div class="lg:col-span-4 bg-white p-3 sm:p-4 rounded-lg border shadow-sm overflow-hidden">
                    
                    <div class="flex justify-between items-center mb-4 w-full sm:w-5/6 md:w-3/4 lg:w-5/6 xl:w-3/4 mx-auto border-b pb-3">
                      <button @click="previousDocument" :disabled="!canNavigatePreviousDocument" class="flex items-center px-3 h-9 text-sm font-medium text-gray-700 bg-white r-lg border border-gray-300 hover:bg-gray-100 hover:text-blue-700 focus:z-10 focus:r-2 focus:r-color-blue-700 disabled:op-50 disabled:cursor-na tr-c" aria-label="Préc."><svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 mr-1.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M11 19l-7-7 7-7m8 14l-7-7 7-7"/></svg>Préc.</button>
                      <h2 v-if="currentDocument" class="text-base md:text-lg font-medium text-gray-800 truncate" :title="`Document ${currentDocumentDisplayIndex} sur ${totalDocuments}`">
              Document : ({{ currentDocumentDisplayIndex }} / {{ totalDocuments }})
            </h2>
                      <button @click="nextDocument" :disabled="!canNavigateNextDocument" class="flex items-center px-3 h-9 text-sm font-medium text-gray-700 bg-white r-lg border border-gray-300 hover:bg-gray-100 hover:text-blue-700 focus:z-10 focus:r-2 focus:r-color-blue-700 disabled:op-50 disabled:cursor-na tr-c" aria-label="Suiv.">Suiv.<svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 ml-1.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M13 5l7 7-7 7M5 5l7 7-7 7"/></svg></button>
                   </div>
                    
                     <div v-if="documents.length > 0">
                         <div class="relative pdf-canvas-container mb-3   mx-auto border r-md   shadow-inner" ref="canvasContainerElement"> 
                              <div v-if="isRenderingPage" class="absolute inset-0 bg-white bg-op-80 flex items-center jc-c z-20 backdrop-blur-sm r-md"><div class="flex items-center"><svg class="animate-spin -ml-1 mr-3 h-5 w-5 text-blue-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle class="op-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"/><path class="op-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"/></svg><span class="text-base font-medium text-blue-700">Rendu page {{renderingPageInfo}}...</span></div></div>
                              <canvas ref="pdfCanvasElement" class="border border-gray-400 block mx-auto max-w-none h-auto shadow-md r-md bg-white tr-opacity dur-300" :class="{'opacity-40': isRenderingPage}"></canvas>
                              
                               <div v-for="sig in visibleSignaturesOnPage" :key="`vis-${sig.uniqueId}`" class="signature-visual no-select absolute border r-md shadow-md flex flex-col items-center jc-c p-1 overflow-hidden z-10" :style="{ left:`${sig.displayX}px`, top:`${sig.displayY}px`, width:`${SIGNATURE_BOX_DIMENSIONS.width}px`, height:`${SIGNATURE_BOX_DIMENSIONS.height}px`, backgroundColor:getSignatoryColorStyle(sig.email, 0.85), borderColor:getSignatoryColorStyle(sig.email, 1), borderWidth:'1.5px' }"><span class="text-[11px] font-semibold text-gray-900 bl w-full tc trunc" :title="`${sig.nom} ${sig.prenom}`">{{sig.nom}} {{sig.prenom}}</span><span class="text-[10px] text-gray-700 bl w-full tc trunc mt-0.5" :title="sig.email">{{sig.email}}</span><span class="absolute -top-2 -right-2 text-[10px] font-bold bg-white r-full px-1.5 py-0.5 tc border leading-tight shadow-sm" :style="{ color:getSignatoryColorStyle(sig.email, 1), borderColor:getSignatoryColorStyle(sig.email, 1) }" :aria-label="`N° ${getSignatureIndexInDocument(sig.uniqueId)+1}`">{{ getSignatureIndexInDocument(sig.uniqueId)+1 }}</span></div>
                          </div>
                          
                         <div v-if="totalPageCount > 1" class="flex items-center jc-c mt-2 w-full sm:w-5/6 md:w-3/4 lg:w-5/6 xl:w-3/4 mx-auto pt-2 border-t">
                            <button @click="previousPage" :disabled="!canNavigatePreviousPage" class="p-2 h-9 text-gray-600 hover:bg-gray-100 hover:text-blue-700 disabled:op-50 disabled:cursor-na tr-c r-md focus:o-n focus:r-2 focus:r-color-blue-500 focus:r-o-1" aria-label="Préc."><svg class="w-5 h-5" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m17 16-4-4 4-4m-6 8-4-4 4-4"/></svg></button>
                            <span class="text-sm text-gray-700 mx-4" aria-live="polite">Page <span class="font-semibold text-gray-900">{{currentPageNumber}}</span>/<span class="font-semibold text-gray-900">{{totalPageCount}}</span></span>
                            <button @click="nextPage" :disabled="!canNavigateNextPage" class="p-2 h-9 text-gray-600 hover:bg-gray-100 hover:text-blue-700 disabled:op-50 disabled:cursor-na tr-c r-md focus:o-n focus:r-2 focus:r-color-blue-500 focus:r-o-1" aria-label="Suiv."><svg class="w-5 h-5" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m7 16 4-4-4-4m6 8 4-4-4-4"/></svg></button>
                         </div>
                     </div>
                     
                      <div v-else class="tc text-gray-500 py-16 border r-lg bg-gray-50 mt-4"><svg xmlns="http://www.w3.org/2000/svg" class="h-12 w-12 mx-auto text-gray-400 mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1"><path stroke-linecap="round" stroke-linejoin="round" d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z"/></svg>Aucun doc valide.</div>
                  </div>
                
                 <div class="lg:col-span-2 space-y-6">
                   <div v-if="signataires.length > 0" class="bg-white p-3 sm:p-4 rounded-lg border shadow-sm">
                       
                       <div>
                          <h3 class="text-lg font-semibold mb-1 text-gray-800">Signataires Disponibles</h3>
                          <p class="text-sm mb-4 text-gray-600">Glissez sur le document.</p>
                          <div v-if="currentDocument && (!availableSignatories || availableSignatories.length === 0)" class="mt-2 p-3 bg-blue-50 rounded-md text-blue-700 text-sm border border-blue-200">
                            Tous les signataires ont été placés sur ce document.
                          </div>
                           <div v-else-if="!currentDocument && documents.length > 0" class="mt-2 p-3 bg-yellow-50 r-md text-yellow-700 text-sm border border-yellow-200">Sélectionnez un document pour voir les signataires disponibles.</div>
                           <div v-else class="space-y-2 mt-2 signatory-source-list max-h-60 overflow-y-auto pr-1 pb-1">
                              <div v-for="sig in availableSignatories" :key="sig.email" :ref="el=>{if(el)draggableSignatoryDivs[sig.email]=el}" class="signatory-draggable-source no-select flex flex-col jc-c items-center p-1 border r-md shadow-sm cursor-grab active:cursor-grabbing bg-white hover:shadow-md tr-all dur-150" :style="{backgroundColor:getSignatoryColorStyle(sig.email, 0.1),borderColor:getSignatoryColorStyle(sig.email, 0.4),width:`${SIGNATURE_BOX_DIMENSIONS.width}px`,height:`${SIGNATURE_BOX_DIMENSIONS.height}px`,'touch-action':'none'}" @pointerdown="handlePointerDown($event, sig)" @dragstart.prevent draggable="false" role="button" :aria-label="`Glisser ${sig.nom}`"><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" :stroke="getSignatoryColorStyle(sig.email,1)" class="size-4 mb-0.5 p-e-n shrink-0 op-80"><path stroke-linecap="round" stroke-linejoin="round" d="M15.042 21.672L13.684 16.6m0 0l-2.51 2.225.569-9.47 5.227 7.917-3.286-.672zM7.518 7.733A8.25 8.25 0 1120.25 10.5M8.288 14.212A5.25 5.25 0 1117.25 10.5"/></svg><span class="text-xs font-semibold trunc px-1 tc p-e-n bl w-full text-gray-800">{{sig.nom}} {{sig.prenom}}</span><span class="text-[10px] text-gray-600 trunc px-1 tc p-e-n bl w-full">({{sig.email}})</span></div>
                           </div>
                      </div>
                      
                       <div class="mt-6 pt-4 border-t">
                          <h3 class="text-lg font-semibold mb-2 text-gray-800">Signatures placées</h3>
                           <p v-if="currentDocument" class="text-xs text-gray-500 mb-3 italic">Document actuel :  {{signaturesForCurrentDocument.length}} / {{totalSignatories}}</p>
                           <p v-else class="text-xs text-gray-500 mb-3 italic">Total signatures placées : {{Object.values(allPlacedSignatures).reduce((s,a)=>s+(a?.length||0),0)}}</p>
                           <div v-if="currentDocument && signaturesForCurrentDocument.length === 0" class="text-sm tc text-gray-500 py-3 italic">Aucune signature placée ici pour ce document.</div>
                           <div v-if="!currentDocument && Object.values(allPlacedSignatures).reduce((s,a)=>s+(a?.length||0),0) > 0" class="text-sm tc text-gray-500 py-3">Sélectionnez un document pour voir les signatures placées.</div>
                           <div v-if="currentDocument && signaturesForCurrentDocument.length === 0 && totalSignatories > 0" class="text-sm text-gray-500 px-1">
                            Glissez un signataire depuis la liste ci-dessus sur le document pour le placer.
                           </div>
                           <transition-group name="list-transition" tag="div" class="space-y-1.5 max-h-60 overflow-y-auto pr-1 pb-1 placed-signature-list">
                             <div v-for="sig in signaturesForCurrentDocument" :key="`placed-${sig.uniqueId}`" class="list-transition-item border bg-white r-md p-2 pr-1 shadow-sm flex justify-between items-center hover:bg-gray-50 tr-c" :style="{borderLeft:`4px solid ${getSignatoryColorStyle(sig.email,1)}`}"><div class="ml-1.5 mr-2 text-sm flex-grow overflow-hidden"><p class="font-semibold text-gray-800 trunc" :title="`${getSignatureIndexInDocument(sig.uniqueId)+1}. ${sig.nom} ${sig.prenom}`"><span class="font-bold mr-1 text-gray-600">{{getSignatureIndexInDocument(sig.uniqueId)+1}}.</span>{{sig.nom}} {{sig.prenom}}</p><p class="text-[11px] text-gray-500 break-words trunc" :title="sig.email">{{sig.email}}</p><p class="text-[11px] text-gray-600 mt-0.5">P:<span class="font-medium">{{sig.page}}</span></p></div><button @click="removePlacedSignature(sig)" class="px-2 py-1 text-xs text-white bg-red-600 rounded-md hover:bg-red-700 ml-2 flex-shrink-0 transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-1 " :aria-label="`Suppr ${sig.nom}`">Supprimer</button></div>
                           </transition-group>
                        </div>
                    </div>
                     
                    <div v-else class="tc text-gray-500 py-10 border r-lg bg-white shadow-sm"><svg xmlns="http://www.w3.org/2000/svg" class="h-12 w-12 mx-auto text-gray-400 mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1"><path stroke-linecap="round" stroke-linejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"/></svg>Aucun signataire.</div>
                 </div>
            </div>
          
           <div class="mt-8 tc border-t border-gray-200 pt-6">
              
              <button
                @click="submitPositions"
                :disabled="isDisabled" 
                :class="['px-8 py-3 text-lg font-semibold rounded-lg shadow-md text-white focus:outline-none focus:ring-2 focus:ring-offset-2 transition-colors duration-150 ease-in-out',
                        isDisabled
                          ? 'bg-gray-400 cursor-not-allowed'
                          : 'bg-blue-600 hover:bg-blue-700 focus:ring-blue-500',
                        ]"
              >
                <span v-if="isSubmitting" class="flex items-center justify-center">
                  <svg class="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"/><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"/></svg>
                  Enregistrement...
                </span>
                <span v-else>Terminer & Enregistrer</span>
              </button>
               <p v-if="!isSubmitting && isDisabled && initialLoadAttempted && documents.length > 0 && signataires.length > 0" class="text-sm text-red-600 mt-3 italic">Placez au moins une signature.</p>
               <p v-if="submissionSuccessMessage" class="text-base text-green-700 mt-4 font-semibold flex items-center jc-c"><svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 mr-1.5 text-green-600" viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"/></svg>{{ submissionSuccessMessage }}</p>
               <p v-if="submissionErrorMessage" class="text-sm text-red-700 mt-3 font-semibold bg-red-50 p-2 r-md border border-red-200 inline-block max-w-md mx-auto"><svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 inline mr-1.5 align-text-bottom text-red-600" viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clip-rule="evenodd"/></svg>Erreur: {{ submissionErrorMessage }}</p>
            </div>
        </div>
  
      
       <div v-if="isDraggingActive" ref="ghostDraggableElement" class="signatory-draggable-ghost no-select fixed flex flex-col jc-c items-center p-1 border-2 border-dashed r-md shadow-xl bg-white bg-op-90" :style="ghostElementStyle" aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" :stroke="getSignatoryColorStyle(currentlyDraggedSignatory?.email||'',1)" class="size-5 mb-0.5 shrink-0"><path stroke-linecap="round" stroke-linejoin="round" d="M15.042 21.672L13.684 16.6m0 0l-2.51 2.225.569-9.47 5.227 7.917-3.286-.672zM7.518 7.733A8.25 8.25 0 1120.25 10.5M8.288 14.212A5.25 5.25 0 1117.25 10.5"/></svg><span class="text-xs font-semibold trunc px-1 tc text-gray-900 bl w-full">{{ currentlyDraggedSignatory?.nom }} {{ currentlyDraggedSignatory?.prenom }}</span><span class="text-[10px] text-gray-600 trunc px-1 tc bl w-full">({{ currentlyDraggedSignatory?.email }})</span></div>
  
    </div>
  </template>
  
  <script setup>
  import { ref, onMounted, onBeforeUnmount, computed, watch, markRaw, nextTick } from 'vue';
  import { useRoute, useRouter } from 'vue-router';
  import axios from '../util/axios';
  import * as pdfjsLib from "pdfjs-dist/legacy/build/pdf";
  import PdfWorkerUrl from 'pdfjs-dist/legacy/build/pdf.worker.mjs?url'; 
  import welcomeNav from '../components/welcomeNav.vue';
  
  
  if (typeof window !== 'undefined') {
    if (pdfjsLib.GlobalWorkerOptions.workerSrc !== PdfWorkerUrl) { 
        pdfjsLib.GlobalWorkerOptions.workerSrc = PdfWorkerUrl;
        console.log(`PDF.js workerSrc configuré sur: ${PdfWorkerUrl}`);
    }
  } else {
    console.warn("PDF.js worker configuration skipped (no window object).");
  }
  
  
  
  
  const SIGNATURE_BOX_DIMENSIONS = { width: 150, height: 60 };
  const PDF_RENDER_SCALE_FACTOR = 0.75; 
  const PLACEMENT_BOUNDS_TOLERANCE = 5;
  const NEGATIVE_COORDINATE_CLAMP_THRESHOLD = -5;
  
  const route = useRoute(); 
  const router = useRouter();
  const puuid = ref(route.params.puuid); 
  const transId = ref(route.params.transid); 
  
  const isLoading = ref(true); 
  const initialLoadAttempted = ref(false); 
  const loadingMessage = ref('Initialisation...');
  const errorMessage = ref(null); 
  
  const isSubmitting = ref(false); 
  const submissionSuccessMessage = ref(null); 
  const submissionErrorMessage = ref(null);
  
  const documents = ref([]); 
  const signataires = ref([]);
  const allPlacedSignatures = ref({});
  
  const currentDocumentInternalIndex = ref(-1); 
  const pdfDocumentInstance = ref(null);
  const totalPageCount = ref(0); 
  const currentPageNumber = ref(1);
  
  const isLoadingDocument = ref(false); 
  const isRenderingPage = ref(false); 
  const renderingPageInfo = ref('');
  
  const pdfCanvasElement = ref(null); 
  const canvasContainerElement = ref(null); 
  let pdfCanvasContext = null; 
  
  const currentRenderScale = ref(PDF_RENDER_SCALE_FACTOR); 
  
  const signatoryColorCache = ref({}); 
  const isDraggingActive = ref(false); 
  const currentlyDraggedSignatory = ref(null);
  const dragStartOffset = ref({ x: 0, y: 0 }); 
  const ghostDraggableElement = ref(null);
  const ghostElementStyle = ref({ 
    position: 'fixed', left: '-9999px', top: '-9999px', opacity: 0, 
    width: `${SIGNATURE_BOX_DIMENSIONS.width}px`, height: `${SIGNATURE_BOX_DIMENSIONS.height}px`, 
    zIndex: 1000, pointerEvents: 'none', cursor: 'grabbing', transition: 'opacity 0.1s ease-out',
  });
  const activePointerId = ref(null); 
  const draggableSignatoryDivs = ref({});
  
  
  const isDisabled = computed(() => {
    return isSubmitting.value || Object.values(allPlacedSignatures.value).reduce((s, a) => s + (a?.length || 0), 0) === 0;
  });

  const totalDocuments = computed(() => documents.value.length);
  const totalSignatories = computed(() => signataires.value.length);
  const currentDocumentDisplayIndex = computed(() => totalDocuments.value > 0 ? currentDocumentInternalIndex.value + 1 : 0);
  const currentDocument = computed(() => (currentDocumentInternalIndex.value >= 0 && currentDocumentInternalIndex.value < totalDocuments.value) ? documents.value[currentDocumentInternalIndex.value] : null);
  const signaturesForCurrentDocument = computed(() => allPlacedSignatures.value[currentDocument.value?.docId] || []);
  const visibleSignaturesOnPage = computed(() => signaturesForCurrentDocument.value.filter(sig => sig.page === currentPageNumber.value));
  const availableSignatories = computed(() => { 
    if (!currentDocument.value || !signataires.value) return []; 
    const placedEmails = new Set(signaturesForCurrentDocument.value.map(s => s.email)); 
    return signataires.value.filter(s => s?.email && !placedEmails.has(s.email)); 
  });
  const canNavigatePreviousPage = computed(() => currentDocument.value && currentPageNumber.value > 1 && !isRenderingPage.value && !isLoadingDocument.value);
  const canNavigateNextPage = computed(() => currentDocument.value && currentPageNumber.value < totalPageCount.value && !isRenderingPage.value && !isLoadingDocument.value);
  const canNavigatePreviousDocument = computed(() => currentDocumentInternalIndex.value > 0 && !isLoadingDocument.value);
  const canNavigateNextDocument = computed(() => currentDocumentInternalIndex.value < totalDocuments.value - 1 && !isLoadingDocument.value);
  
  const handleError = (msg, ctx="Général", critical=false) => { 
    console.error(`[${ctx} Error] ${msg}`); 
    const displayMsg = `[${ctx}] ${msg}`;
    if (critical) { errorMessage.value = displayMsg; isLoading.value = false; } 
    else {
      if (ctx === "Submit Positions") submissionErrorMessage.value = displayMsg;
      else if (!errorMessage.value) errorMessage.value = displayMsg;
    }
    isLoadingDocument.value=false; isRenderingPage.value=false; isSubmitting.value=false; 
  };
  
  const fetchTransactionConfigAndSigners = async () => { 
    if (!puuid.value || !transId.value) throw new Error("PUUID ou TransID manquant."); 
    loadingMessage.value='Chargement configuration...'; 
    const url = `/protected-resource/Transaction/config/${puuid}/trans/${transId}`; 
    console.log("Fetching config from:", url);
    try { 
      const response = await axios.get(url); 
      if(!response.data || !Array.isArray(response.data.pdfs) || !Array.isArray(response.data.signersInfo)){ 
        throw new Error("Format de configuration invalide."); 
      } 
      console.log("Config et signataires OK pour TransId:", response.data.transId); 
      return response.data; 
    } catch (e){ 
      const errorMsg = e.response?.data?.message || e.response?.data?.detail || e.message || "Erreur inconnue."; 
      throw new Error(`Chargement config: ${errorMsg}`); 
    } 
  };
    
  const loadInitialData = async () => {
      console.log("Début loadInitialData.");
      isLoading.value = true; initialLoadAttempted.value = false; errorMessage.value = null;
      documents.value = []; signataires.value = []; allPlacedSignatures.value = {};
      currentDocumentInternalIndex.value = -1; pdfCanvasContext = null; 
      
      try {
          const configData = await fetchTransactionConfigAndSigners();
          signataires.value = (configData.signersInfo || []).map(s => ({ 
            email: s.email, nom: s.nom, prenom: s.prenom, mobile: s.telephone || s.mobile || '', 
          }));
          console.log(`${signataires.value.length} signataires initialisés.`);
          
          const pdfsList = configData.pdfs || [];
          documents.value = pdfsList.map(pdf => {
               if (!pdf.base64Data || typeof pdf.base64Data !== 'string' || pdf.base64Data.trim() === '') {
                  console.warn(`PDF ${pdf.pdfId} ('${pdf.name}') sans base64 valide. Ignoré.`); return null;
              }
              return { docId: pdf.pdfId, docName: pdf.name || `Doc ${pdf.pdfId}`, docBase64: pdf.base64Data };
          }).filter(doc => doc !== null);
  
          console.log(`${documents.value.length}/${pdfsList.length} documents valides.`);
          if (documents.value.length === 0 && pdfsList.length > 0) {
              throw new Error("Aucun document valide trouvé.");
          }
      } catch (e) { handleError(e.message || "Erreur init.", "Initial Load", true);
      } finally { 
        isLoading.value=false; initialLoadAttempted.value=true; loadingMessage.value=''; 
        await nextTick(); 
        initializeFirstDocument(); 
        console.log("Fin loadInitialData.");
      }
  };
  
  const initializeFirstDocument = () => { 
    console.log("Init premier document..."); 
    cleanUpCurrentPdfResources(); 
    if(totalDocuments.value > 0) { loadDocumentByIndex(0); } 
    else { console.log("Aucun document à initialiser."); clearCanvasArea(); } 
  };
  
  const reinitializeOnDocumentsChange = () => { 
    console.log("Réinit après changement documents."); 
    let idx = 0; 
    if(totalDocuments.value > 0){ idx = (currentDocumentInternalIndex.value >= 0 && currentDocumentInternalIndex.value < totalDocuments.value) ? currentDocumentInternalIndex.value : 0; } 
    else { cleanUpCurrentPdfResources(); allPlacedSignatures.value={}; currentDocumentInternalIndex.value=-1; return; } 
    loadDocumentByIndex(idx); 
  };

  const cleanUpCurrentPdfResources = () => { 
    console.log("Nettoyage ressources PDF.");
    destroyPdfInstance(); clearCanvasArea(); 
    currentPageNumber.value=1; totalPageCount.value=0; 
    if(isDraggingActive.value) cancelActiveDrag(); 
  };

  const clearCanvasArea = () => { 
    const canvas = pdfCanvasElement.value; 
    if(pdfCanvasContext && canvas instanceof HTMLCanvasElement){ pdfCanvasContext.clearRect(0,0,canvas.width,canvas.height); }
    if (canvas instanceof HTMLCanvasElement) { canvas.width=1; canvas.height=1; canvas.style.width='auto'; canvas.style.height='auto';}
  };

  const destroyPdfInstance = () => { 
    if(pdfDocumentInstance.value){
      console.log("Destruction instance PDFJS.");
      if (typeof pdfDocumentInstance.value.destroy === 'function') {
        pdfDocumentInstance.value.destroy().catch(e => console.warn("Erreur mineure destruction PDF:", e));
      }
      pdfDocumentInstance.value=null; 
    }
  };
  
  const loadDocumentByIndex = async (idx) => {
      if(isLoadingDocument.value) { console.warn(`Chargement doc ignoré: déjà en cours (idx ${idx}).`); return; }
      if (idx < 0 || idx >= totalDocuments.value) { console.error(`Index doc invalide: ${idx}. Total: ${totalDocuments.value}`); return; }

      console.log(`Début chargement doc idx ${idx}.`);
      isLoadingDocument.value = true; errorMessage.value = null; 
      submissionErrorMessage.value = null; submissionSuccessMessage.value = null;
      
      cleanUpCurrentPdfResources(); 
      
      const docData = documents.value[idx];
      if (!docData?.docId || !docData?.docBase64) { 
        handleError(`Données doc idx ${idx} invalides.`, "Load Document", true); 
        isLoadingDocument.value = false; currentDocumentInternalIndex.value = -1; return; 
      }
      
      try {
          console.log(`Décodage Base64: ${docData.docName}`);
          let pdfBytes; 
          try { pdfBytes = Uint8Array.from(atob(docData.docBase64), c=>c.charCodeAt(0)); } 
          catch (e) { console.error("Erreur décodage Base64:", e); throw new Error("Base64 doc invalide."); }
          
          console.log(`Chargement PDF "${docData.docName}" avec PDF.js.`);
          const loadingTask = pdfjsLib.getDocument({data: pdfBytes}); 
          const pdf = await loadingTask.promise;
          
          if (!pdf?.numPages) { throw new Error("PDF invalide/corrompu."); }
          
          pdfDocumentInstance.value = markRaw(pdf); 
          totalPageCount.value = pdf.numPages;
          currentDocumentInternalIndex.value = idx;
          console.log(`Doc "${docData.docName}" chargé. Pages: ${totalPageCount.value}. Idx: ${idx}`);
          
          const canvas = pdfCanvasElement.value;
          if (canvas instanceof HTMLCanvasElement) {
              if (!pdfCanvasContext) {
                  pdfCanvasContext = canvas.getContext('2d', { alpha: false });
                  if (!pdfCanvasContext) throw new Error("Echec getCtx (loadDoc).");
                  console.log("Ctx Canvas 2D obtenu (loadDoc).");
              }
          } else throw new Error("Canvas PDF invalide (loadDoc).");
          
          await nextTick(); 
          console.log("Appel renderPdfPage(1) pour nouveau doc.");
          await renderPdfPage(1); 
          
      } catch(e){ 
        console.error(`Echec critique chargement "${docData.docName}":`, e);
        currentDocumentInternalIndex.value = -1; 
        handleError(`Chargement "${docData.docName}": ${e.message}`,"Load Document", true); 
      }
      finally { 
        isLoadingDocument.value = false; 
        console.log(`Fin chargement doc idx ${idx}. isLoadingDocument: ${isLoadingDocument.value}`);
      }
  };
  
  const renderPdfPage = async (pageNumberToRender) => {
      if (isRenderingPage.value) { console.warn(`Rendu page ${pageNumberToRender} ignoré: autre rendu en cours.`); return; }
      if (!pdfDocumentInstance.value?.getPage) { console.warn(`Rendu page ${pageNumberToRender} ignoré: instance PDF non dispo.`); return; }

      if (pageNumberToRender < 1 || pageNumberToRender > totalPageCount.value) { 
        console.warn(`Numéro page ${pageNumberToRender} invalide. Total: ${totalPageCount.value}.`); return; 
      }
      
      const canvas = pdfCanvasElement.value; 
      if (!(canvas instanceof HTMLCanvasElement)) { handleError("Canvas PDF absent/invalide.", "Render Page", true); return; }
      
      if (!pdfCanvasContext) {
          pdfCanvasContext = canvas.getContext('2d', { alpha: false });
          if (!pdfCanvasContext) { handleError("Echec getCtx (render).", "Render Page", true); return; }
          console.log("Ctx Canvas 2D obtenu (render).");
      }

      console.log(`Début rendu page ${pageNumberToRender}. Scale: ${currentRenderScale.value}`); 
      isRenderingPage.value = true; renderingPageInfo.value = `${pageNumberToRender}/${totalPageCount.value}`;
      
      try {
          const page = await pdfDocumentInstance.value.getPage(pageNumberToRender);
          const viewport = page.getViewport({ scale: currentRenderScale.value });
          console.log(`Viewport page ${pageNumberToRender}: L ${viewport.width.toFixed(2)}, H ${viewport.height.toFixed(2)}`);

          console.log(`Nettoyage canvas (actuel: ${canvas.width}x${canvas.height}) avant rendu page ${pageNumberToRender}.`);
          pdfCanvasContext.clearRect(0, 0, canvas.width, canvas.height);
          
          if (Math.abs(canvas.height - viewport.height) > 0.5 || Math.abs(canvas.width - viewport.width) > 0.5) { 
               console.log(`Ajustement taille canvas de ${canvas.width}x${canvas.height} à ${viewport.width.toFixed(2)}x${viewport.height.toFixed(2)}`);
               canvas.height = viewport.height; canvas.width = viewport.width; 
               canvas.style.height = `${Math.round(viewport.height)}px`; canvas.style.width = `${Math.round(viewport.width)}px`;
               await nextTick(); 
           }
           
          const renderContext = { canvasContext: pdfCanvasContext, viewport: viewport };
          console.log(`Appel page.render() pour page ${pageNumberToRender}.`);
          await page.render(renderContext).promise;
          
          currentPageNumber.value = pageNumberToRender; 
          console.log(`Page ${pageNumberToRender} rendue OK.`);
      } catch (e) { 
        console.error(`Erreur critique rendu page ${pageNumberToRender}:`, e);
        handleError(`Rendu page ${pageNumberToRender}: ${e.message}`, "Render Page", false);
      } finally { 
        isRenderingPage.value = false; renderingPageInfo.value = ''; 
        console.log(`Fin rendu page ${pageNumberToRender}. isRenderingPage: ${isRenderingPage.value}`);
      }
  };

  const previousPage = () => { if(canNavigatePreviousPage.value) renderPdfPage(currentPageNumber.value - 1); };
  const nextPage = () => { if(canNavigateNextPage.value) renderPdfPage(currentPageNumber.value + 1); };
  const previousDocument = () => { if(canNavigatePreviousDocument.value) loadDocumentByIndex(currentDocumentInternalIndex.value - 1); };
  const nextDocument = () => { if(canNavigateNextDocument.value) loadDocumentByIndex(currentDocumentInternalIndex.value + 1); };
  
  const getSignatureIndexInDocument = (uniqueId) => signaturesForCurrentDocument.value.findIndex(s => s.uniqueId === uniqueId);
  const hashCode = (str) => { let h=0; for(let i=0;i<str.length;i++) h=(Math.imul(31,h)+str.charCodeAt(i))|0; return Math.abs(h); };
  const getSignatoryColorStyle = (email, opacity = 1) => {
      if (!email) return `hsla(0, 0%, 70%, ${opacity})`;
      const cache = signatoryColorCache.value; const cacheKey = `${email}-${opacity}`;
      if (cache[cacheKey]) return cache[cacheKey];
      const baseKey = `${email}_base_hsl`;
      if (!cache[baseKey]) { const hash = hashCode(email); const hue = hash % 360; const saturation = 60+(hash%31); const lightness = 45+(hash%16); cache[baseKey] = {h:hue,s:saturation,l:lightness}; }
      const baseColor = cache[baseKey]; const color = `hsla(${baseColor.h}, ${baseColor.s}%, ${baseColor.l}%, ${opacity})`;
      cache[cacheKey] = color; return color;
  };
  
  const handlePointerDown = (event, signatory) => { 
    if(!event.isPrimary||isDraggingActive.value||isLoadingDocument.value||isRenderingPage.value)return; 
    const currentDoc = currentDocument.value; 
    if(!currentDoc||signaturesForCurrentDocument.value.some(s=>s.email===signatory.email)){const el=event.currentTarget;if(el instanceof HTMLElement){el.classList.add('shake');setTimeout(()=>el?.classList.remove('shake'),500);}return;} 
    event.preventDefault(); currentlyDraggedSignatory.value = {...signatory}; isDraggingActive.value = true; 
    activePointerId.value = event.pointerId; const srcEl = event.currentTarget; const rect = srcEl.getBoundingClientRect(); 
    dragStartOffset.value = {x:event.clientX-rect.left,y:event.clientY-rect.top}; 
    const gX=event.clientX-dragStartOffset.value.x,gY=event.clientY-dragStartOffset.value.y; 
    ghostElementStyle.value = {...ghostElementStyle.value, left:`${gX}px`,top:`${gY}px`,opacity:1,cursor:'grabbing',backgroundColor:getSignatoryColorStyle(signatory.email,0.85),borderColor:getSignatoryColorStyle(signatory.email,1), borderWidth:'2px', borderStyle:'dashed', borderRadius:'0.375rem', boxShadow:'0 10px 15px -3px rgba(0,0,0,0.1), 0 4px 6px -2px rgba(0,0,0,0.05)'}; 
    try{srcEl.setPointerCapture(activePointerId.value);}catch(e){console.warn("setPointerCapture failed:",e);} 
    window.addEventListener("pointermove",handlePointerMove,{passive:true}); 
    window.addEventListener("pointerup",handlePointerUp); window.addEventListener("pointercancel",handlePointerUp); 
  };
  
  const handlePointerMove = (event) => { if(!isDraggingActive.value||event.pointerId!==activePointerId.value)return; ghostElementStyle.value.left=`${event.clientX-dragStartOffset.value.x}px`; ghostElementStyle.value.top=`${event.clientY-dragStartOffset.value.y}px`; };
  
  const handlePointerUp = (event) => {
      if(!isDraggingActive.value||(activePointerId.value !== null && event.pointerId !== activePointerId.value)) return;
      try {
          const sigEmail = currentlyDraggedSignatory.value?.email;
          if (sigEmail) { const el = draggableSignatoryDivs.value[sigEmail]; if(el?.hasPointerCapture(activePointerId.value)) el.releasePointerCapture(activePointerId.value); }
          else if (event.target?.releasePointerCapture) event.target.releasePointerCapture(activePointerId.value);
      } catch(e){console.warn("releasePointerCapture failed:",e);}
      const ghostEl=ghostDraggableElement.value, canvasEl=pdfCanvasElement.value, containerEl=canvasContainerElement.value;
      if(ghostEl && canvasEl && containerEl instanceof HTMLElement && currentlyDraggedSignatory.value){
          const gR=ghostEl.getBoundingClientRect(), ctnR=containerEl.getBoundingClientRect(), cvsR=canvasEl.getBoundingClientRect();
          const isOverlapping = !(gR.right<ctnR.left+PLACEMENT_BOUNDS_TOLERANCE||gR.left>ctnR.right-PLACEMENT_BOUNDS_TOLERANCE||gR.bottom<ctnR.top+PLACEMENT_BOUNDS_TOLERANCE||gR.top>ctnR.bottom-PLACEMENT_BOUNDS_TOLERANCE);
          if(isOverlapping){ 
            let relX=gR.left-cvsR.left, relY=gR.top-cvsR.top; 
            relX=Math.max(0, Math.min(relX, cvsR.width-SIGNATURE_BOX_DIMENSIONS.width)); 
            relY=Math.max(0, Math.min(relY, cvsR.height-SIGNATURE_BOX_DIMENSIONS.height)); 
            addSignatureAtPosition(currentlyDraggedSignatory.value, relX, relY); 
          } 
      }
      resetDragState();
  };
  
  const cancelActiveDrag = () => { if(isDraggingActive.value){console.log("Cancel drag.");try{const sigEmail=currentlyDraggedSignatory.value?.email;if(sigEmail&&activePointerId.value!==null){const el=draggableSignatoryDivs.value[sigEmail];if(el?.hasPointerCapture(activePointerId.value))el.releasePointerCapture(activePointerId.value);}}catch(e){}resetDragState();} };
  const resetDragState = () => {isDraggingActive.value=false;currentlyDraggedSignatory.value=null;dragStartOffset.value={x:0,y:0};ghostElementStyle.value.opacity=0;ghostElementStyle.value.left='-9999px';ghostElementStyle.value.top='-9999px';activePointerId.value=null;cleanUpPointerListeners();};
  const cleanUpPointerListeners = () => {window.removeEventListener("pointermove",handlePointerMove);window.removeEventListener("pointerup",handlePointerUp);window.removeEventListener("pointercancel",handlePointerUp);};

  const addSignatureAtPosition = (sigData, dX, dY) => { 
    const canvas=pdfCanvasElement.value, doc=currentDocument.value, pdfInst=pdfDocumentInstance.value; 
    if(!sigData?.email||!doc||!pdfInst||!(canvas?.width>1)){handleError("Prérequis signature manquants.", "Place Signature", false);return;} 
    const docId=doc.docId; 
    if(signaturesForCurrentDocument.value.some(s=>s.email===sigData.email)){handleError(`Signataire ${sigData.email} déjà placé.`, "Place Signature", false);return;} 
    try{
      const cH=canvas.height, sigBoxH=SIGNATURE_BOX_DIMENSIONS.height, scale=currentRenderScale.value; 
      const pdfX=(dX/scale), pdfY=(cH-dY-sigBoxH)/scale; 
      let fPdfX=(pdfX<0&&pdfX>NEGATIVE_COORDINATE_CLAMP_THRESHOLD)?0:pdfX; 
      let fPdfY=(pdfY<0&&pdfY>NEGATIVE_COORDINATE_CLAMP_THRESHOLD)?0:pdfY; 
      if(fPdfX<NEGATIVE_COORDINATE_CLAMP_THRESHOLD||fPdfY<NEGATIVE_COORDINATE_CLAMP_THRESHOLD) throw new Error(`Coordonnées PDF (${fPdfX.toFixed(0)},${fPdfY.toFixed(0)}) hors limites.`);
      const sigObj={uniqueId:`${docId}-${sigData.email}-${Date.now()}`,docId,email:sigData.email,nom:sigData.nom,prenom:sigData.prenom,mobile:sigData.mobile,page:currentPageNumber.value,pdfX:Math.round(Math.max(0,fPdfX)),pdfY:Math.round(Math.max(0,fPdfY)),displayX:parseFloat(dX.toFixed(1)),displayY:parseFloat(dY.toFixed(1)),pdfWidth:Math.round(SIGNATURE_BOX_DIMENSIONS.width/scale),pdfHeight:Math.round(SIGNATURE_BOX_DIMENSIONS.height/scale)}; 
      console.log('Ajout signature:',{...sigObj}); 
      const curSigs=allPlacedSignatures.value[docId]||[]; 
      allPlacedSignatures.value={...allPlacedSignatures.value,[docId]:[...curSigs,sigObj]};
    }catch(e){handleError(`Calcul position: ${e.message}`, "Calculate Position", false);} 
  };
  
  const removePlacedSignature = (sigToRemove) => { 
    if(!sigToRemove?.uniqueId||!sigToRemove?.docId)return; 
    const{docId,uniqueId}=sigToRemove; const curSigs=allPlacedSignatures.value[docId]||[];
    const updSigs=curSigs.filter(s=>s.uniqueId!==uniqueId); 
    if(updSigs.length<curSigs.length){console.log('Suppr signature:',{...sigToRemove}); const newAllSigs={...allPlacedSignatures.value};(updSigs.length===0)?delete newAllSigs[docId]:newAllSigs[docId]=updSigs; allPlacedSignatures.value=newAllSigs;} 
  };
  
  const formatPositionsForApi = () => { 
    const payload=[];if(!allPlacedSignatures.value)return[]; 
    for(const docId in allPlacedSignatures.value){allPlacedSignatures.value[docId]?.forEach?.(s=>{if(s.docId&&s.page!==undefined&&s.pdfX!==undefined&&s.pdfY!==undefined&&s.email)payload.push({documentId:s.docId,page:s.page,posX:s.pdfX,posY:s.pdfY,signataireEmail:s.email}); else console.warn("Format API: Sig ignorée.",s);});} 
    console.log("Payload formaté pour API:", payload); 
    return payload; 
  };
  
  const submitPositions = async () => { 
    submissionSuccessMessage.value=null;submissionErrorMessage.value=null;errorMessage.value=null; 
    const payload=formatPositionsForApi(); 
    
    if(Object.values(allPlacedSignatures.value).reduce((s,a)=>s+(a?.length||0),0) === 0){
      submissionErrorMessage.value="Veuillez placer au moins une signature.";
      return;
    } 
    
    isSubmitting.value=true; 
    const url=`/protected-resource/Transaction/Positionner/${puuid}/trans/${transId}`; 
    try{
      console.log("POST positions:",url, payload); 
      const resp=await axios.post(url,payload); 
      console.log("Réponse API:", resp); 
      submissionSuccessMessage.value="Positions enregistrées!";
    }
    catch(err){
      console.error("Erreur soumission positions:", err.response || err);
      const apiErrDetail = err.response?.data?.detail || "Détails non disponibles";
      const apiErrTitle = err.response?.data?.title || err.response?.data?.message || err.message || "Erreur interne du serveur.";
      submissionErrorMessage.value = `Échec: ${apiErrTitle} (${apiErrDetail})`; 
      handleError(`${apiErrTitle} - ${apiErrDetail}`,"Submit Positions", false); 
    }
    finally{isSubmitting.value=false;} 
  };
  
  onMounted(async () => { 
    console.log("Mounted. PUUID:", puuid.value, "TransID:", transId.value); 
    if (typeof window !== 'undefined' && pdfjsLib.GlobalWorkerOptions.workerSrc !== PdfWorkerUrl) {
        console.warn("PDF.js workerSrc non setté, tentative maintenant.");
        pdfjsLib.GlobalWorkerOptions.workerSrc = PdfWorkerUrl;
    }
    await loadInitialData(); 
  });
  
  onBeforeUnmount(() => { 
    console.log("Unmounting..."); 
    cleanUpCurrentPdfResources(); cleanUpPointerListeners(); pdfCanvasContext = null; 
  });
  
  watch(documents, (newDocs, oldDocs)=>{ 
    if(initialLoadAttempted.value && newDocs !== oldDocs){ 
      console.log("Watch `documents`: Changement détecté."); 
      reinitializeOnDocumentsChange();
    } 
  }, { deep: false }); 
  
  watch(signataires, (newSignataires, oldSignataires)=>{ 
    if(initialLoadAttempted.value && newSignataires !== oldSignataires){ 
      console.log("Watch `signataires`: Changement détecté."); 
      signatoryColorCache.value={};
    } 
  }, { deep: true });
  
  watch(() => [route.params.puuid, route.params.transid], ([newPuuid, newTransId], [oldPuuid, oldTransId]) => {
    if (initialLoadAttempted.value && (newPuuid !== oldPuuid || newTransId !== oldTransId)) {
        console.log("Changement params route. Rechargement.");
        puuid.value = newPuuid; transId.value = newTransId;
        isLoading.value = true; documents.value = []; signataires.value = [];
        allPlacedSignatures.value = {}; currentDocumentInternalIndex.value = -1;
        destroyPdfInstance(); pdfCanvasContext = null; currentPageNumber.value = 1;
        totalPageCount.value = 0; errorMessage.value = null;
        submissionErrorMessage.value = null; submissionSuccessMessage.value = null;
        loadInitialData();
    }
  });

  </script>
  
  <style scoped>
  .no-select{-webkit-user-select:none;-moz-user-select:none;-ms-user-select:none;user-select:none}
  .signature-placement-container{position:relative}
  .pdf-canvas-container{position:relative;width:-moz-fit-content;width:fit-content;max-width:100%;margin-left:auto;margin-right:auto}
  canvas{display:block;height:auto} 
  .signatory-draggable-source:active{transform:scale(1.03);box-shadow:0 4px 8px rgba(0,0,0,.2);z-index:50;cursor:grabbing!important}
  /* Removed button:disabled from here as it's handled by Tailwind classes now */
  .list-transition-item{transition:all .35s cubic-bezier(.55,0,.1,1)}
  .list-transition-enter-from,.list-transition-leave-to{opacity:0;transform:translate(30px,-10px) scale(.9)}
  @keyframes shake{0%,100%{transform:translateX(0)}25%{transform:translateX(-4px)}50%{transform:translateX(4px)}75%{transform:translateX(-4px)}}
  .shake{animation:shake .35s cubic-bezier(.36,.07,.19,.97) both}
  .signatory-source-list::-webkit-scrollbar,.placed-signature-list::-webkit-scrollbar{width:5px;height:5px}
  .signatory-source-list::-webkit-scrollbar-thumb,.placed-signature-list::-webkit-scrollbar-thumb{background-color:#cbd5e1;border-radius:3px}
  .signatory-source-list::-webkit-scrollbar-track,.placed-signature-list::-webkit-scrollbar-track{background:#f1f5f9}
  
  .op-80{opacity:.8}.op-25{opacity:.25}.op-75{opacity:.75}.op-90{opacity:.9}.op-40{opacity:.4}.op-50{opacity:.5}.op-85{opacity:.85}
  .size-4{width:1rem;height:1rem}.size-5{width:1.25rem;height:1.25rem}.size-12{width:3rem;height:3rem}
  .p-e-n{pointer-events:none}.shrink-0{flex-shrink:0}.trunc{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
  .tc{text-align:center}.bl{display:block}.w-full{width:100%}.jc-c{justify-content:center} /* Keep jc-c if used elsewhere, or change to justify-center */
  .r-md{border-radius:.375rem}.r-lg{border-radius:.5rem}.r-full{border-radius:9999px}
  .tr-c{transition-property:color,background-color,border-color,fill,stroke,opacity,box-shadow,transform,-webkit-backdrop-filter,backdrop-filter;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}
  .tr-opacity{transition-property:opacity}.tr-all{transition-property:all}
  .dur-150{transition-duration:.15s}.dur-300{transition-duration:.3s}
  .ease-in-out{transition-timing-function:cubic-bezier(.4,0,.2,1)}
  /* Focus styles are now handled by Tailwind's focus:ring utilities on the button directly */
  /* .focus\:o-n:focus{outline:2px solid transparent;outline-offset:2px} */
  /* .focus\:r-2:focus{...} etc. are removed as Tailwind handles focus rings better */

  .bg-op-80 { --tw-bg-opacity: 0.8; background-color: rgb(255 255 255 / var(--tw-bg-opacity)); }
  .bg-op-90 { --tw-bg-opacity: 0.9; background-color: rgb(255 255 255 / var(--tw-bg-opacity)); }
  .disabled\:op-50:disabled { opacity: 0.5; } /* Still useful if you want to apply opacity via this class */
  .disabled\:cursor-na:disabled { cursor: not-allowed; } /* Still useful */
  </style>