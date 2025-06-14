<template>
  <div class="mx-4">
    <h1 class="text-center text-2xl font-extrabold mb-8">Mes Signatures</h1>
  </div>
  <div class="w-full max-w-xl mx-auto border border-gray-300 px-4 sm:px-8 py-6 sm:py-8 rounded-lg shadow-md">

    <div v-if="signatureData.length > 0" class="mb-6">
       <h2 class="text-lg font-semibold text-center mb-4">
         Mes signatures enregistrées ({{ signatureData.length }}/3)
       </h2>
       <div class="grid grid-cols-3 gap-3 sm:gap-4">
         <div
            v-for="(signature, index) in signatureData"
            :key="signature.id"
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
              :src="signature.dataUrl"
              alt="Signature Preview"
              class="h-full w-full object-contain"
            />
         </div>
       </div>
    </div>

    <hr v-if="signatureData.length > 0 && signatureData.length < 3" class="my-6 border-gray-300">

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

    <div v-if="!showDrawingPad && signatureData.length < 3" class="col-span-12">
       <h2 class="text-lg font-semibold text-center mb-4">Ajouter une nouvelle signature</h2>
      <div class="flex items-center justify-center w-full flex-col sm:flex-row gap-4">

          <button
            @click="activateDrawingPad"
             class="flex-1 w-full sm:w-auto flex flex-col items-center justify-center min-h-[12rem] sm:min-h-[16rem] border-2 border-blue-400 border-dashed rounded-lg cursor-pointer bg-blue-50 hover:bg-blue-100 transition-colors duration-150 text-blue-700 p-4 text-center"
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-8 sm:size-10 mb-3"><path stroke-linecap="round" stroke-linejoin="round" d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0 1 15.75 21H5.25A2.25 2.25 0 0 1 3 18.75V8.25A2.25 2.25 0 0 1 5.25 6H10" /></svg>
             <p class="text-sm sm:text-base font-semibold">Dessiner</p>
              <p class="text-xs sm:text-sm text-gray-600">Créer avec la souris/doigt</p>
          </button>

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

     <div v-if="!showDrawingPad && signatureData.length >= 3" class="text-center text-gray-600 mt-6">
        Vous avez atteint le nombre maximum de 3 signatures enregistrées.
     </div>

  </div>
</template>

<script>
import axios from '../util/axios';
import SignaturePad from 'signature_pad';
import { nextTick } from 'vue';
import { jwtDecode } from "jwt-decode";

export default {
  name: 'Signatures',
  data() {
    return {
      signatureData: [],
      showDrawingPad: false,
      signaturePadInstance: null,
      isDrawingPadEmpty: true,
      userId: null,
      canvasWidth: 400,
      canvasHeight: 200,
    };
  },
  mounted() {
    this.getSignatures();
    window.addEventListener('resize', this.resizeCanvas);
  },
  beforeUnmount() {
    if (this.signaturePadInstance) {
      this.signaturePadInstance.off();
    }
    window.removeEventListener('resize', this.resizeCanvas);
  },
  methods: {
    getUserIdFromToken() {
      try {
        const token = localStorage.getItem("authToken");
        if (token) {
          const decoded = jwtDecode(token);
          this.userId = decoded["http://schemas.xmlsoap.org/ws/2005/05/identity/claims/nameidentifier"];
          if (this.userId) {
            return true;
          } else {
            return false;
          }
        } else {
          return false;
        }
      } catch (error) {
        this.userId = null;
        return false;
      }
    },

    async getSignatures() {
        if (!this.userId) {
            if (!this.getUserIdFromToken()) {
                 return;
            }
        }

        try {
            const res = await axios.get(`/protected-resource/Signature/getsignatures/${this.userId}`);
            this.signatureData = res.data.map(signature => {
                if (!signature.signatureId || !signature.signatureBase) {
                    return null;
                }
                const extension = signature.sigExtension?.toLowerCase() || 'png';
                let prefix = `data:image/${extension};base64,`;
                if (extension === 'svg') {
                     prefix = `data:image/svg+xml;base64,`;
                }
                return {
                    id: signature.signatureId,
                    dataUrl: prefix + signature.signatureBase
                };
            }).filter(Boolean);

        } catch (error) {
            if (error.response?.status === 401) {
               
            }
        }
    },

    initializeSignaturePad() {
       nextTick(() => {
           const canvas = this.$refs.signaturePadCanvas;
           if (!canvas) { return; }
           if (this.signaturePadInstance) { this.signaturePadInstance.off(); }
           this.setCanvasDimensions(canvas);
           this.signaturePadInstance = new SignaturePad(canvas, {
              backgroundColor: 'rgb(255, 255, 255)',
              penColor: 'rgb(0, 0, 0)',
              minWidth: 2,
              maxWidth: 4
            });
           this.signaturePadInstance.clear();
           this.isDrawingPadEmpty = true;
           this.signaturePadInstance.addEventListener("beginStroke", () => { this.isDrawingPadEmpty = false; });
       });
    },

    setCanvasDimensions(canvas) {
         if (!canvas) return;
         const parentElement = canvas.parentElement;
         let parentWidth = this.canvasWidth;
         if (parentElement && parentElement.clientWidth > 0) {
              parentWidth = parentElement.clientWidth - 1;
         }
         const logicalWidth = Math.min(parentWidth, 600);
         const logicalHeight = Math.round(logicalWidth / 2);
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
         if (!this.signaturePadInstance || !this.showDrawingPad) return;
         const canvas = this.$refs.signaturePadCanvas;
         if (!canvas) return;
         const data = this.signaturePadInstance.isEmpty() ? null : this.signaturePadInstance.toDataURL();
         this.setCanvasDimensions(canvas);
         this.signaturePadInstance.clear();
         if (data) {
             const img = new Image();
             img.onload = () => {
                canvas.getContext('2d').drawImage(img, 0, 0);
                this.isDrawingPadEmpty = false;
             };
             img.onerror = () => {
                 this.isDrawingPadEmpty = true;
             }
             img.src = data;
         } else {
             this.isDrawingPadEmpty = true;
         }
    },

    activateDrawingPad() {
        if (this.signatureData.length >= 3) {
             return;
        }
        this.showDrawingPad = true;
        this.initializeSignaturePad();
    },

    cancelDrawing() {
        this.showDrawingPad = false;
        if(this.signaturePadInstance) {
             this.signaturePadInstance.off();
             this.signaturePadInstance = null;
        }
    },

    clearSignaturePad() {
      if (this.signaturePadInstance) {
           this.signaturePadInstance.clear();
           this.isDrawingPadEmpty = true;
        }
    },

    async saveDrawnSignature() {
      if (!this.signaturePadInstance || this.signaturePadInstance.isEmpty()) {
         return;
        }
      if (this.signatureData.length >= 3) {
         return;
      }
      if (!this.userId && !this.getUserIdFromToken()) {
            return;
      }

      try {
        const base64DataURL = this.signaturePadInstance.toDataURL("image/png");
        const base64String = base64DataURL.split(',')[1];

        await axios.post(`/protected-resource/Signature/AddSignature/${this.userId}`, {
            sigBase64: base64String,
            signatureType: "Dessinee",
            sigExtension: "png"
        });

        this.signaturePadInstance.clear();
        this.isDrawingPadEmpty = true;
        this.showDrawingPad = false;
        this.signaturePadInstance.off();
        this.signaturePadInstance = null;

        await this.getSignatures();

      } catch (error) {
        
      }
    },

    async handleFileUpload(event) {
        const file = event.target.files[0];
        if (!file) return;

        if (this.signatureData.length >= 3) {
             event.target.value = null;
             return;
        }

        const validTypes = ["image/png", "image/jpeg", "image/jpg", "image/svg+xml"];
        if (!validTypes.includes(file.type)) {
             event.target.value = null;
             return;
        }

        if (!this.userId && !this.getUserIdFromToken()) {
            event.target.value = null;
            return;
        }

        const reader = new FileReader();
        reader.onload = async () => {
            try {
                const base64DataURL = reader.result;
                const base64String = base64DataURL.split(',')[1];
                const extension = file.name.split('.').pop()?.toLowerCase() || 'png';

                await axios.post(`/protected-resource/Signature/AddSignature/${this.userId}`, {
                    sigBase64: base64String,
                    signatureType: `Upload`,
                    sigExtension: extension
                });

                await this.getSignatures();

            } catch (error) {
                 
            } finally {
                 event.target.value = null;
            }
        };
        reader.onerror = (error) => {
            event.target.value = null;
        }
        reader.readAsDataURL(file);
    },

    async removeSignature(indexToRemove) {
        const signatureToDelete = this.signatureData[indexToRemove];
        if (!signatureToDelete?.id) {
            return;
        }

        const signatureId = signatureToDelete.id;

       

        try {
            await axios.delete(`/protected-resource/Signature/remove/${this.userId}/${signatureId}`).then(()=>{
               this.getSignatures();
              window.location.reload();
            });
           
        } catch (error) {
            
        }
    },
  },
};
</script>

<style scoped>
.aspect-video {
  aspect-ratio: 16 / 9;
}
canvas[ref="signaturePadCanvas"] {
  cursor: crosshair;
  max-width: 100%;
  height: auto;
  display: block;
}
button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
</style>