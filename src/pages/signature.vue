<template>
  <div class="mx-4">
    <h1 class="text-center text-2xl font-extrabold mb-8">Mes Signatures</h1>
  </div>
  <div class="w-full max-w-xl mx-auto border border-gray-300 px-4 sm:px-8 py-6 sm:py-8 rounded-lg shadow-md">

    <!-- Display Saved Signatures -->
    <div v-if="signatureData.length > 0" class="mb-6">
       <h2 class="text-lg font-semibold text-center mb-4">
         Mes signatures enregistrées ({{ signatureData.length }}/3)
       </h2>
       <div class="grid grid-cols-3 gap-3 sm:gap-4">
         <div
            v-for="(signature, index) in signatureData"
            :key="index"
            class="col-span-1 relative border border-gray-300 border-dashed rounded-lg aspect-video flex items-center justify-center p-1 bg-white"
          >
            <button
              @click.stop="removeSignature(index)"
              class="h-5 w-5 sm:h-6 sm:w-6 absolute right-[-8px] top-[-8px] sm:right-[-10px] sm:top-[-10px] bg-red-500 rounded-full flex justify-center items-center text-white z-10 hover:bg-red-700 transition-colors duration-150"
               title="Supprimer cette signature"
            >
             <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" class="size-3 sm:size-4"><path stroke-linecap="round" stroke-linejoin="round" d="M6 18 18 6M6 6l12 12" /></svg>
            </button>
            <img
              :src="signature"
              alt="Signature Preview"
              class="h-full w-full object-contain"
            />
         </div>
       </div>
    </div>

    <!-- Separator -->
    <hr v-if="signatureData.length > 0 && signatureData.length < 3" class="my-6 border-gray-300">

    <!-- Drawing Pad Area (conditional) -->
     <div v-if="showDrawingPad" class="mb-4">
         <h2 class="text-lg font-semibold mb-3 text-center">Dessinez votre signature ci-dessous :</h2>
        <canvas
            ref="signaturePadCanvas"
            class="border border-gray-400 rounded-md bg-white w-full mx-auto block shadow-inner"
            :width="canvasWidth"
            :height="canvasHeight"
            style="touch-action: none;"
        ></canvas>
         <div class="flex justify-center flex-wrap gap-2 sm:gap-3 mt-3">
             <button @click="clearSignaturePad" class="px-4 py-2 text-sm bg-gray-200 hover:bg-gray-300 rounded shadow transition-colors duration-150">
                 Effacer
             </button>
            <button @click="saveDrawnSignature" :disabled="isDrawingPadEmpty" class="px-4 py-2 text-sm bg-blue-600 hover:bg-blue-700 text-white rounded shadow disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-150">
                 Enregistrer dessin
            </button>
             <button @click="cancelDrawing" class="px-4 py-2 text-sm bg-red-500 hover:bg-red-600 text-white rounded shadow transition-colors duration-150">
                Annuler
            </button>
         </div>
     </div>

    <!-- Add/Upload Area (conditional) -->
    <div v-if="!showDrawingPad && signatureData.length < 3" class="col-span-12">
       <h2 class="text-lg font-semibold text-center mb-4">Ajouter une nouvelle signature</h2>
      <div class="flex items-center justify-center w-full flex-col sm:flex-row gap-4">

         <!-- Draw Button -->
          <button
            @click="activateDrawingPad"
             class="flex-1 w-full sm:w-auto flex flex-col items-center justify-center min-h-[12rem] sm:min-h-[16rem] border-2 border-blue-400 border-dashed rounded-lg cursor-pointer bg-blue-50 hover:bg-blue-100 transition-colors duration-150 text-blue-700 p-4 text-center"
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-8 sm:size-10 mb-3"><path stroke-linecap="round" stroke-linejoin="round" d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0 1 15.75 21H5.25A2.25 2.25 0 0 1 3 18.75V8.25A2.25 2.25 0 0 1 5.25 6H10" /></svg>
             <p class="text-sm sm:text-base font-semibold">Dessiner</p>
              <p class="text-xs sm:text-sm text-gray-600">Créer avec la souris/doigt</p>
          </button>

        <!-- Upload Button/Area -->
        <label
          for="dropzone-file"
           class="flex-1 w-full sm:w-auto flex flex-col items-center justify-center min-h-[12rem] sm:min-h-[16rem] border-2 border-gray-300 border-dashed rounded-lg cursor-pointer bg-gray-50 hover:bg-gray-100 transition-colors duration-150 p-4 text-center"
        >
          <div class="flex flex-col items-center justify-center text-center">
            <svg class="w-8 h-8 mb-3 text-gray-500" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 20 16"><path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 13h3a3 3 0 0 0 0-6h-.025A5.56 5.56 0 0 0 16 6.5 5.5 5.5 0 0 0 5.207 5.021C5.137 5.017 5.071 5 5 5a4 4 0 0 0 0 8h2.167M10 15V6m0 0L8 8m2-2 2 2"/></svg>
            <p class="text-sm sm:text-base font-semibold text-gray-600"><span class="font-semibold">Télécharger</span></p>
            <p class="text-xs sm:text-sm text-gray-500">(ou glisser-déposer)</p>
            <p class="text-xs text-gray-500 mt-1">PNG, JPG, SVG (Max 3)</p>
          </div>
          <input id="dropzone-file" type="file" class="hidden" accept=".png,.jpg,.jpeg,.svg" @change="handleFileUpload"/>
        </label>
      </div>
    </div>

     <!-- Message when max signatures reached -->
     <div v-if="!showDrawingPad && signatureData.length >= 3" class="text-center text-gray-600 mt-6">
        Vous avez atteint le nombre maximum de 3 signatures enregistrées.
     </div>

  </div>
</template>

<script>
import axios from 'axios'; // Keep if used elsewhere, not directly needed for signature part if using 'instance'
import instance from '../util/axios'; // Assuming this is your configured axios instance
import SignaturePad from 'signature_pad';
import { nextTick } from 'vue'; // Import nextTick

export default {
  name: 'SignatureManager', // Give component a name
  data() {
    return {
      // signatureImg: "", // Unused based on current logic
      signatureData: [], // Holds BASE64 data URLs of saved signatures from backend
      showDrawingPad: false, // Control visibility of the drawing canvas
      signaturePadInstance: null, // Holds the SignaturePad library instance
      isDrawingPadEmpty: true, // Track if the user has drawn anything
      // Adjust canvas dimensions for responsiveness or desired fixed size
      canvasWidth: 400, // Base width
      canvasHeight: 200, // Base height
    };
  },
  mounted() {
    this.getSignatures();
    // Init pad only when shown
    window.addEventListener('resize', this.resizeCanvas);
  },
  beforeUnmount() {
    if (this.signaturePadInstance) {
      this.signaturePadInstance.off();
    }
    window.removeEventListener('resize', this.resizeCanvas);
  },
  methods: {
    async getSignatures() {
        try {
            const res = await instance.get("/api/Signature/getsignatures");
            this.signatureData = res.data.map(signature => {
                // Ensure the base64 string is correctly formatted as a data URL
                // Assuming API returns RAW base64 string without prefix
                const extension = signature.sigExtension?.toLowerCase() || 'png'; // default to png if not provided
                let prefix = `data:image/${extension};base64,`;
                // Handle SVG specific case if needed
                if (extension === 'svg') {
                     prefix = `data:image/svg+xml;base64,`;
                }
                return prefix + signature.signatureBase;
            });
            console.log("Signatures fetched successfully:", this.signatureData.length);
        } catch (error) {
            console.error("Error fetching signatures:", error.response?.data || error.message);
             alert("Impossible de charger les signatures enregistrées.");
        }
    },

    initializeSignaturePad() {
       nextTick(() => {
           const canvas = this.$refs.signaturePadCanvas;
           if (!canvas) { console.error("Signature pad canvas ref not found!"); return; }

           if (this.signaturePadInstance) { this.signaturePadInstance.off(); }

           // Adjust parent container's width if needed, before calculating canvas size
            this.setCanvasDimensions(canvas); // Set initial size and high DPI buffer

           this.signaturePadInstance = new SignaturePad(canvas, {
                backgroundColor: 'rgb(255, 255, 255)',
                penColor: 'rgb(0, 0, 0)'
            });
            // Redundant clear? resize already clears. Kept just in case.
            this.signaturePadInstance.clear();

             this.signaturePadInstance.addEventListener("beginStroke", () => { this.isDrawingPadEmpty = false; });
            this.isDrawingPadEmpty = true;
             console.log("SignaturePad Initialized");
       });
    },

    // Set canvas logical and physical dimensions
    setCanvasDimensions(canvas) {
         if (!canvas) return;

        // Determine logical size (e.g., match parent width, up to a max)
         const parentWidth = canvas.parentElement.clientWidth > 0 ? canvas.parentElement.clientWidth - 10 : this.canvasWidth; // Subtract padding/border
         const logicalWidth = Math.min(parentWidth, 600); // Example max width
         const logicalHeight = Math.round(logicalWidth / 2); // Maintain 2:1 aspect ratio

         this.canvasWidth = logicalWidth;
         this.canvasHeight = logicalHeight;

         const ratio = Math.max(window.devicePixelRatio || 1, 1);
         canvas.width = this.canvasWidth * ratio;
         canvas.height = this.canvasHeight * ratio;
         canvas.style.width = `${this.canvasWidth}px`;
         canvas.style.height = `${this.canvasHeight}px`;
         canvas.getContext('2d').scale(ratio, ratio);
    },

    resizeCanvas() {
         if (!this.signaturePadInstance || !this.showDrawingPad) return; // Only resize if pad active
         const canvas = this.$refs.signaturePadCanvas;
         if (!canvas) return;

         console.log("Resizing canvas...");
         // Store current content, resize, clear, restore content
         const data = this.signaturePadInstance.toDataURL();
         this.setCanvasDimensions(canvas); // Recalculate and set size
         this.signaturePadInstance.clear(); // Necessary after context scale change
          // Note: Redrawing previous content might be desired on resize, but often clearing is fine.
         // If needed:
         // this.signaturePadInstance.fromDataURL(data);
          // Make sure empty state is correct after resize/redraw logic
         this.isDrawingPadEmpty = this.signaturePadInstance.isEmpty();
         console.log("Canvas Resized & Cleared");
    },


    activateDrawingPad() {
        if (this.signatureData.length >= 3) { alert("Maximum de 3 signatures atteint."); return; }
        this.showDrawingPad = true;
        this.initializeSignaturePad();
    },

    cancelDrawing() {
        this.showDrawingPad = false;
        if(this.signaturePadInstance) { this.signaturePadInstance.off(); this.signaturePadInstance = null; }
    },

    clearSignaturePad() {
      if (this.signaturePadInstance) { this.signaturePadInstance.clear(); this.isDrawingPadEmpty = true; }
    },

    async saveDrawnSignature() {
      if (!this.signaturePadInstance || this.signaturePadInstance.isEmpty()) { alert("Veuillez dessiner votre signature."); return; }
      if (this.signatureData.length >= 3) { alert("Maximum de 3 signatures atteint."); return; }

      try {
        // Reduce quality slightly for smaller file size if needed (0.0 to 1.0)
        // const base64DataURL = this.signaturePadInstance.toDataURL('image/png', 0.9);
        const base64DataURL = this.signaturePadInstance.toDataURL(); // Default PNG
        const base64String = base64DataURL.split(',')[1];

        await instance.post("/api/Signature/AddSignature", {
            sigBase64: base64String,
            signatureType: "Dessinee",
            sigExtension: "png"
        });

        console.log("Drawn signature sent.");
        this.signaturePadInstance.clear(); this.isDrawingPadEmpty = true; this.showDrawingPad = false;
        await this.getSignatures(); // Refresh

      } catch (error) {
        console.error("Error saving drawn signature:", error.response?.data || error.message);
        alert("Erreur sauvegarde signature dessinée.");
      }
    },

    async handleFileUpload(event) { // Make async
        const file = event.target.files[0];
        if (!file) return; // No file selected

        if (this.signatureData.length >= 3) { alert("Maximum 3 signatures."); event.target.value = null; return; }
        const validTypes = ["image/png", "image/jpeg", "image/jpg", "image/svg+xml"];
        if (!validTypes.includes(file.type)) { alert("Type invalide (PNG, JPG, SVG)."); event.target.value = null; return; }

        // Optional: Check file size
        // const maxSizeMB = 2;
        // if (file.size > maxSizeMB * 1024 * 1024) {
        //     alert(`Fichier trop grand (Max ${maxSizeMB}MB).`);
        //     event.target.value = null; return;
        // }

        const reader = new FileReader();
        reader.onload = async () => {
            try {
                const base64DataURL = reader.result;
                const base64String = base64DataURL.split(',')[1];
                const extension = file.name.split('.').pop().toLowerCase();

                await instance.post("/api/Signature/AddSignature", {
                    sigBase64: base64String,
                    signatureType: `Upload ${extension.toUpperCase()}`,
                    sigExtension: extension
                });
                console.log("Uploaded signature added.");
                await this.getSignatures(); // Refresh
            } catch (error) {
                 console.error("Error adding uploaded signature:", error.response?.data || error.message);
                 alert("Erreur ajout signature téléchargée.");
            } finally { event.target.value = null; }
        };
         reader.onerror = (error) => { console.error("FileReader error:", error); alert("Erreur lecture fichier."); event.target.value = null; }
        reader.readAsDataURL(file);
    },

    async removeSignature(indexToRemove) {
        if (indexToRemove < 0 || indexToRemove >= this.signatureData.length) { console.warn("Invalid index:", indexToRemove); return; }
        if (!confirm("Êtes-vous sûr de vouloir supprimer cette signature ?")) { return; }

        const signatureToRemoveBase64 = this.signatureData[indexToRemove].split(',')[1];

         try {
             // --- IMPORTANT: IMPLEMENT BACKEND DELETE ---
             // await instance.delete(`/api/Signature/deleteSignature`, { data: { signatureBase64: signatureToRemoveBase64 } });
              await new Promise(resolve => setTimeout(resolve, 100)); // Simulate network delay for now
              console.warn("Backend delete simulated for index:", indexToRemove);
             // --- END IMPORTANT ---

            await this.getSignatures(); // Refresh list AFTER backend confirms deletion

         } catch (error) {
             console.error("Error removing signature:", error.response?.data || error.message);
             alert("Erreur suppression signature.");
         }
    },
  },
};
</script>

<style scoped>
/* Add specific styles if needed, Tailwind covers most */
.aspect-video {
  aspect-ratio: 16 / 9; /* Or remove if natural aspect ratio is better */
}
.text-xxs { font-size: 0.65rem; line-height: 0.9rem; }

/* Style the signature pad */
canvas[ref="signaturePadCanvas"] {
  cursor: crosshair;
  /* Ensure width/height styles set in JS are respected */
   max-width: 100%; /* Prevent exceeding parent bounds */
   height: auto; /* Allow height to adjust based on JS setting */
}
</style>