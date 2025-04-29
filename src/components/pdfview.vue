<template>
  <div class="px-20 grid grid-cols-6 gap-2">
    <!-- Colonne de visualisation PDF -->
    <div class="block col-span-4">
      <!-- Informations et navigation du document -->
      <div class="flex justify-between items-center mb-2 w-2/3">
        <div>
          <button
            @click="prevDocument"
            :disabled="currentDocumentIndex <= 0"
            class="px-3 h-8 mr-2 text-sm font-medium text-gray-700 bg-white rounded-lg border border-gray-300 hover:bg-gray-100 hover:text-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Document précédent
          </button>
        </div>

        <div class="flex-grow text-center">
          <h2 v-if="currentDocument" class="text-lg font-medium">
            Document : ({{ currentDocumentIndex + 1 }} / {{ documents.length }})
            <!-- {{ currentDocument.docId }} -->
          </h2>
          <div v-else>
            <span class="text-red-500"
              >Aucun document chargé ou sélectionné.</span
            >
          </div>
        </div>

        <div>
          <button
            @click="nextDocument"
            :disabled="currentDocumentIndex >= documents.length - 1"
            class="px-3 h-8 text-sm font-medium text-gray-700 bg-white rounded-lg border border-gray-300 hover:bg-gray-100 hover:text-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Document suivant
          </button>
        </div>
      </div>

      <!-- Canvas pour PDF -->
      <div class="relative">
        <canvas ref="canvasRef" class="border border-black border-2"></canvas>

        <!-- Divs de signature statiques (Signatures placées pour le doc/page actuel) -->
        <div
          v-for="(signature, index) in visibleSignatureDivs"
          :key="`${signature.docId}-${signature.email}-${signature.page}-${index}`"
          class="signature-div no-select"
          :style="{
            left: signature.displayX + 'px',
            top: signature.displayY + 'px',
            position: 'absolute',
            display: 'flex',
          }"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="currentColor"
            class="size-6"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M3.75 3.75v4.5m0-4.5h4.5m-4.5 0L9 9M3.75 20.25v-4.5m0 4.5h4.5m-4.5 0L9 15M20.25 3.75h-4.5m4.5 0v4.5m0-4.5L15 9m5.25 11.25h-4.5m4.5 0v-4.5m0 4.5L15 15"
            />
          </svg>
          <span class="text-xs truncate px-1"
            >{{ signature.nom }} {{ signature.prenom }}</span
          >
          <span class="absolute top-0 right-1 text-xs font-bold">
            {{ signature.originalIndex + 1 }}
          </span>
        </div>

        <!-- Div de signature déplaçable -->
        <div
          v-if="currentDocument"
          class="flex flex-col justify-center items-center no-select"
          :style="divStyle"
          @mousedown="startDrag"
          @mousemove="dragDiv"
          @mouseup="stopDrag"
          @mouseleave="stopDrag"
          ref="draggableDiv"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="currentColor"
            class="size-4"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M3.75 3.75v4.5m0-4.5h4.5m-4.5 0L9 9M3.75 20.25v-4.5m0 4.5h4.5m-4.5 0L9 15M20.25 3.75h-4.5m4.5 0v4.5m0-4.5L15 9m5.25 11.25h-4.5m4.5 0v-4.5m0 4.5L15 15"
            />
          </svg>
          <h1 class="text-xs">Placer la signature</h1>
          <span v-if="selectedSignataire" class="text-xs truncate px-1">
            Pour : {{ selectedSignataire.nom }} {{ selectedSignataire.prenom }}
          </span>
        </div>
      </div>

      <!-- Navigation entre pages -->
      <div class="flex items-center justify-center my-2 w-2/3">
        <button
          @click="prevPage"
          :disabled="currentPage <= 1 || !currentDocument"
          class="flex items-center justify-center px-3 h-8 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <svg
            class="w-6 h-6 text-gray-800"
            aria-hidden="true"
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            fill="none"
            viewBox="0 0 24 24"
          >
            <path
              stroke="currentColor"
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="m17 16-4-4 4-4m-6 8-4-4 4-4"
            />
          </svg>
        </button>
        <span class="text-sm text-gray-700 mx-4">
          Page
          <span class="font-semibold text-gray-900">{{ currentPage }}</span>
          sur
          <span class="font-semibold text-gray-900">{{ totalPages }}</span>
        </span>
        <button
          @click="nextPage"
          :disabled="currentPage >= totalPages || !currentDocument"
          class="flex items-center justify-center px-3 h-8 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <svg
            class="w-6 h-6 text-gray-800"
            aria-hidden="true"
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            fill="none"
            viewBox="0 0 24 24"
          >
            <path
              stroke="currentColor"
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="m7 16 4-4-4-4m6 8 4-4-4-4"
            />
          </svg>
        </button>
      </div>
    </div>

    <!-- Colonne latérale -->
    <div class="signataires-view col-span-2">
      <!-- Sélection du signataire -->
      <div
        v-if="
          signataireView.length > 0 &&
          signataireView.some((s) => s.nom || s.prenom || s.email)
        "
        class="signataires-view mt-6 p-4 bg-gray-100 rounded-md"
      >
        <h3 class="text-lg font-semibold mb-2">1. Choisir un signataire :</h3>
        <select v-model="selectedSignataire" class="w-full p-2 border rounded">
          <option :value="null" disabled>
            -- Sélectionner un signataire --
          </option>
          <option
            v-for="signataire in signataireView"
            :key="signataire.email"
            :value="signataire"
          >
            {{ signataire.nom }} {{ signataire.prenom }} ({{
              signataire.email
            }})
          </option>
        </select>
      </div>
      <div v-else class="mt-6 p-4 bg-yellow-100 rounded-md text-yellow-800">
        Aucun signataire fourni ou trouvé. Impossible d'ajouter des signatures.
      </div>

      <!-- Bouton d'ajout de signature -->
      <div class="mt-4 p-4 bg-gray-100 rounded-md">
        <h3 class="text-lg font-semibold mb-2">
          2. Placer & Ajouter signature :
        </h3>
        <p class="text-sm mb-2">
          Déplacez la boîte sur le PDF, puis cliquez sur Ajouter.
        </p>
        <button
          @click="addSignature"
          :disabled="!selectedSignataire || !currentDocument"
          class="w-full my-2 py-1.5 px-2 inline-flex items-center justify-center gap-x-1 text-sm font-medium rounded-md border border-gray-300 bg-white text-gray-800 hover:bg-gray-50 focus:outline-none focus:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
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
            <path d="M5 12h14"></path>
            <path d="M12 5v14"></path>
          </svg>
          Ajouter signature pour
          {{ selectedSignataire ? selectedSignataire.nom : "..." }}
        </button>
      </div>

      <div class="bg-gray-100 border rounded mt-6 p-4">
        <h3 class="text-lg font-semibold mb-2">
          Signatures placées (ce document) :
        </h3>
        <div
          v-if="currentDocumentSignatures.length === 0"
          class="text-sm text-gray-500"
        >
          Aucune signature placée sur ce document pour l'instant.
        </div>
        <div
          v-for="(signature, index) in currentDocumentSignatures"
          :key="`${signature.docId}-${signature.email}-${signature.page}-${index}`"
          class="border rounded p-2 mb-2 bg-white shadow flex justify-between items-center"
        >
          <div class="mx-2 text-sm">
            <p class="font-semibold">
              {{ signature.nom }} {{ signature.prenom }}
            </p>
            <p>Page : {{ signature.page }}</p>

            <p class="text-xs text-gray-500">Index Doc : {{ index + 1 }}</p>
          </div>
          <button
            @click="removeSignature(signature)"
            class="px-2 py-1 text-xs text-white bg-red-500 rounded hover:bg-red-600"
          >
            Supprimer
          </button>
        </div>
      </div>
    </div>
  </div>
</template>
<script>
import { markRaw } from "vue";
import * as pdfjsLib from "pdfjs-dist/legacy/build/pdf";
import pdfWorker from "pdfjs-dist/legacy/build/pdf.worker?url";
pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorker;

// --- Constants ---
const SIGNATURE_BOX_WIDTH = 150;
const SIGNATURE_BOX_HEIGHT = 60;
const PDF_RENDER_SCALE = 0.75;
const BOUNDARY_TOLERANCE = 10; // Pixels allowed slightly outside canvas edges

export default {
  props: {
    documents: {
      type: Array,
      required: true,
      validator: (docs) => {
        const isValid =
          Array.isArray(docs) &&
          docs.every(
            (doc) =>
              doc &&
              typeof doc.docId === "string" &&
              typeof doc.docBase64 === "string"
          );
        if (!isValid) {
          console.error(
            "Invalid 'documents' prop format. Expected Array of {docId: String, docBase64: String}."
          );
        }
        return isValid;
      },
    },
    signataires: {
      type: Array,
      default: () => [],
    },
  },
  data() {
    return {
      currentDocumentIndex: -1,
      pdf: null, // Will hold the markRaw PDF object
      currentPage: 1,
      totalPages: 1,
      canvas: null,
      ctx: null,
      scale: PDF_RENDER_SCALE,
      signataireView: [],
      selectedSignataire: null,
      signaturePositions: {}, // Stores all signatures { docId: [{ uniqueId, ... }, ...] }
      isDragging: false,
      offsetX: 0,
      offsetY: 0,
      mouseX: 0,
      mouseY: 0,
      divStyle: {
        width: `${SIGNATURE_BOX_WIDTH}px`,
        height: `${SIGNATURE_BOX_HEIGHT}px`,
        backgroundColor: "rgba(200, 220, 255, 0.8)",
        boxShadow: "2px 2px 5px rgba(0, 0, 0, 0.3)",
        border: "2px dashed blue",
        position: "absolute",
        top: "10px",
        left: "10px",
        cursor: "grab",
        zIndex: 10,
      },
      initialDivStyle: {
        width: `${SIGNATURE_BOX_WIDTH}px`,
        height: `${SIGNATURE_BOX_HEIGHT}px`,
        backgroundColor: "rgba(200, 220, 255, 0.8)",
        boxShadow: "2px 2px 5px rgba(0, 0, 0, 0.3)",
        border: "2px dashed blue",
        position: "absolute",
        top: "10px",
        left: "10px",
        cursor: "grab",
        zIndex: 10,
      },
    };
  },
  computed: {
    currentDocument() {
      if (
        this.currentDocumentIndex >= 0 &&
        this.currentDocumentIndex < this.documents.length
      ) {
        return this.documents[this.currentDocumentIndex];
      }
      return null;
    },
    currentDocumentSignatures() {
      if (!this.currentDocument) {
        return [];
      }
      const docId = this.currentDocument.docId;
      const signatures = this.signaturePositions[docId] || [];
      // Add originalIndex here relative to the current document's signatures
      return signatures.map((sig, index) => ({ ...sig, originalIndex: index }));
    },
    visibleSignatureDivs() {
      // Filter the signatures (which now include originalIndex) for the current page
      const signaturesForPage = this.currentDocumentSignatures.filter(
        (sig) => sig.page === this.currentPage
      );
      console.log(
        `[COMPUTED] Visible Signatures for page ${this.currentPage}: ${signaturesForPage.length}`
      );
      return signaturesForPage;
    },
  },
  beforeUnmount() {
    console.log("[LIFECYCLE] beforeUnmount called.");
    this.destroyCurrentPdf();
  },
  mounted() {
    console.log("[MOUNTED] Component mounted.");
    this.canvas = this.$refs.canvasRef;
    if (this.canvas) {
      this.ctx = this.canvas.getContext("2d");
    } else {
      console.error("[MOUNTED] Canvas reference not found!");
      return;
    }

    this.loadSignataires();

    if (this.documents && this.documents.length > 0) {
      console.log(
        `[MOUNTED] Found ${this.documents.length} documents. Loading first.`
      );
      this.loadDocumentByIndex(0);
    } else {
      console.warn("[MOUNTED] No documents provided.");
    }

    this.resetDraggableDivPosition();
  },
  watch: {
    signataires(newSignataires) {
      this.loadSignataires();
    },
    documents(newDocs) {
      console.log("[WATCH] Documents prop changed.");
      if (newDocs && newDocs.length > 0) {
        const newIndex =
          this.currentDocumentIndex >= 0 &&
          this.currentDocumentIndex < newDocs.length
            ? this.currentDocumentIndex
            : 0;
        this.loadDocumentByIndex(newIndex);
      } else {
        this.destroyCurrentPdf();
        this.clearPdfView();
        this.currentDocumentIndex = -1;
        this.signaturePositions = {};
      }
    },
    signataireView: {
      immediate: true,
      handler(newSignataireView) {
        console.log("[WATCH] signataireView changed.");
        if (!this.selectedSignataire && newSignataireView?.length > 0) {
          this.selectedSignataire =
            newSignataireView.find((s) => s && s.email) || null;
        } else if (
          this.selectedSignataire &&
          !newSignataireView?.some(
            (s) => s.email === this.selectedSignataire.email
          )
        ) {
          this.selectedSignataire =
            newSignataireView.find((s) => s && s.email) || null;
        }
      },
    },
  },
  methods: {
    destroyCurrentPdf() {
      // Destroys the current PDF.js object if it exists and has a destroy method
      if (this.pdf && typeof this.pdf.destroy === "function") {
        console.log("[METHOD] Destroying previous PDF object...");
        try {
          this.pdf.destroy();
          console.log("[METHOD] Previous PDF object destroyed.");
        } catch (destroyError) {
          console.error("[METHOD] Error destroying PDF object:", destroyError);
        } finally {
          this.pdf = null; // Ensure it's nullified after attempting destruction
        }
      } else if (this.pdf) {
        // If it exists but lacks destroy, just nullify
        console.log(
          "[METHOD] PDF object found but no destroy method, nullifying."
        );
        this.pdf = null;
      }
      // If it's already null, do nothing
    },

    clearPdfView() {
      // Clears the canvas and resets reactive page counters. Does NOT destroy the PDF object.
      console.log("[METHOD] clearPdfView called.");
      if (this.ctx && this.canvas) {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
      }
      this.currentPage = 1;
      this.totalPages = 1;
    },

    async loadDocumentByIndex(index) {
      // Loads a PDF document by its index in the props.documents array
      console.log(`[METHOD] loadDocumentByIndex called with index: ${index}`);
      // --- Cleanup previous state ---
      this.destroyCurrentPdf(); // Destroy the old PDF object
      this.currentPage = 1; // Reset page counter
      this.totalPages = 1; // Reset total pages
      if (this.ctx && this.canvas) {
        // Clear the visual canvas
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
      }
      // --- ---

      // Validate index
      if (index < 0 || index >= this.documents.length) {
        console.error(`[LOAD] Invalid document index: ${index}`);
        this.currentDocumentIndex = -1; // Ensure index reflects invalid state
        return; // Stop loading process
      }

      // Set the current index and get the document data
      this.currentDocumentIndex = index;
      const doc = this.documents[index];
      console.log(`[LOAD] Loading document ID: ${doc.docId}`);

      try {
        // Decode Base64 and convert to Uint8Array for PDF.js
        console.log(
          "[LOAD] Decoding base64 string and converting to Uint8Array..."
        );
        const byteCharacters = atob(doc.docBase64);
        const byteNumbers = new Array(byteCharacters.length);
        for (let i = 0; i < byteCharacters.length; i++) {
          byteNumbers[i] = byteCharacters.charCodeAt(i);
        }
        const pdfDataUint8 = new Uint8Array(byteNumbers);
        console.log("[LOAD] Base64 decoded and converted successfully.");

        // Load the PDF using PDF.js
        console.log("[LOAD] Getting PDF document object from data...");
        pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorker; // Ensure worker is specified
        const loadingTask = pdfjsLib.getDocument({ data: pdfDataUint8 });
        const loadedPdf = await loadingTask.promise; // Wait for PDF object
        console.log("[LOAD] PDF document object obtained from promise.");

        // Store the PDF object non-reactively using markRaw
        this.pdf = markRaw(loadedPdf);
        console.log("[LOAD] PDF object assigned to this.pdf using markRaw.");
        console.log("[LOAD] PDF Object structure check:", this.pdf); // Log structure for debugging

        // Validate the loaded PDF object
        if (
          !this.pdf ||
          !this.pdf.numPages ||
          typeof this.pdf.getPage !== "function"
        ) {
          console.error(
            "[LOAD] Loaded PDF object seems invalid immediately after loading/markRaw."
          );
          throw new Error("Failed to obtain valid PDF object structure.");
        }

        // Update reactive properties (total pages, current page)
        this.totalPages = this.pdf.numPages;
        this.currentPage = 1; // Start at page 1
        console.log(`[LOAD] PDF loaded: ${this.totalPages} pages.`);

        // Render the first page
        await this.renderPage(this.currentPage);
        // Reset the draggable signature box position
        this.resetDraggableDivPosition();
      } catch (error) {
        // Handle errors during loading
        console.error(`[LOAD] Error loading PDF ID ${doc.docId}:`, error);
        this.destroyCurrentPdf(); // Ensure cleanup on error
        this.clearPdfView(); // Reset display state
        this.currentDocumentIndex = -1; // Reset index to invalid state
        alert(`Failed to load document: ${doc.docId}. Check console.`);
        // Log start of base64 for potential debugging of input data
        console.error(`Base64 start: ${doc.docBase64?.substring(0, 100)}...`);
      }
    },

    async renderPage(pageNumber) {
      // Renders a specific page of the currently loaded PDF onto the canvas
      console.log(`[METHOD] renderPage called for page: ${pageNumber}`);
      // Check if PDF object is valid and ready
      if (!this.pdf || typeof this.pdf.getPage !== "function") {
        console.warn(
          "[RENDER] No valid PDF loaded or getPage method missing. Cannot render page."
        );
        // Optionally clear canvas or show an error message on canvas
        if (this.ctx && this.canvas)
          this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        return;
      }
      // Check if page number is within valid range
      if (pageNumber < 1 || pageNumber > this.totalPages) {
        console.warn(
          `[RENDER] Invalid page number ${pageNumber}. Total pages: ${this.totalPages}.`
        );
        if (this.ctx && this.canvas)
          this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        return;
      }

      try {
        // Get the page object from PDF.js
        console.log(
          `[RENDER] Getting page ${pageNumber} from this.pdf object...`
        );
        const page = await this.pdf.getPage(pageNumber);
        console.log(`[RENDER] Page ${pageNumber} obtained successfully.`);

        // Check if page object is valid
        if (!page) {
          console.error(
            `[RENDER] PDF object returned null or undefined for page ${pageNumber}.`
          );
          throw new Error(`Failed to get page ${pageNumber}.`);
        }

        // Get viewport for scaling
        const viewport = page.getViewport({ scale: this.scale });
        console.log(
          `[RENDER] Viewport created. Width: ${viewport.width}, Height: ${viewport.height}, Scale: ${this.scale}`
        );

        // Ensure canvas context is available
        if (!this.ctx) {
          console.error("[RENDER] Canvas context (ctx) is not available!");
          return;
        }

        // Set canvas dimensions to match viewport
        this.canvas.height = viewport.height;
        this.canvas.width = viewport.width;
        console.log(
          `[RENDER] Canvas dimensions set to: ${this.canvas.width}x${this.canvas.height}`
        );

        // Prepare rendering context
        const renderContext = {
          canvasContext: this.ctx,
          viewport: viewport,
        };

        // Start the rendering process
        console.log(`[RENDER] Starting rendering page ${pageNumber}...`);
        await page.render(renderContext).promise; // Wait for rendering to complete
        console.log(`[RENDER] Page ${pageNumber} rendered successfully.`);

        // Update the reactive currentPage state only after successful render
        this.currentPage = pageNumber;
      } catch (error) {
        // Handle errors during rendering
        console.error(
          `[RENDER] Error during renderPage for page ${pageNumber}:`,
          error
        );
        console.error("[RENDER] PDF object state at time of error:", this.pdf); // Log PDF object for debugging
        // Check if it's the specific 'private field' error again
        if (
          error instanceof TypeError &&
          error.message.includes("private field")
        ) {
          console.error(
            "[RENDER] Encountered 'Cannot read from private field' error again. PDF object might be corrupted despite markRaw."
          );
        }
        // Clear the canvas to indicate failure
        if (this.ctx && this.canvas)
          this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        alert(`Failed to render page ${pageNumber}. Check console.`);
      }
    },

    async prevPage() {
      // Renders the previous page if not on the first page
      console.log("[METHOD] prevPage called.");
      if (this.currentPage > 1) {
        await this.renderPage(this.currentPage - 1);
      }
    },

    async nextPage() {
      // Renders the next page if not on the last page
      console.log("[METHOD] nextPage called.");
      if (this.currentPage < this.totalPages) {
        await this.renderPage(this.currentPage + 1);
      }
    },

    prevDocument() {
      // Loads the previous document in the documents array
      console.log("[METHOD] prevDocument called.");
      if (this.currentDocumentIndex > 0) {
        this.loadDocumentByIndex(this.currentDocumentIndex - 1);
      }
    },

    nextDocument() {
      // Loads the next document in the documents array
      console.log("[METHOD] nextDocument called.");
      if (this.currentDocumentIndex < this.documents.length - 1) {
        this.loadDocumentByIndex(this.currentDocumentIndex + 1);
      }
    },

    loadSignataires() {
      // Filters and prepares the list of signatories for display
      console.log("[METHOD] loadSignataires called.");
      if (this.signataires && Array.isArray(this.signataires)) {
        // Filter out any potentially invalid entries (e.g., null or missing email)
        this.signataireView = this.signataires.filter((s) => s && s.email);
        console.log(
          `[SIGN] Loaded ${this.signataireView.length} valid signatories.`
        );
      } else {
        console.warn("[SIGN] No signataires provided or incorrect format.");
        this.signataireView = []; // Ensure it's an empty array if prop is invalid
      }
      // Note: Auto-selection logic is handled by the watcher on `signataireView`
    },

    startDrag(e) {
      // Initiates dragging the signature placement box
      console.log("[DRAG] startDrag called.");
      // Prevent dragging if no document is loaded or draggable ref is missing
      if (!this.currentDocument || !this.$refs.draggableDiv) return;
      this.isDragging = true;
      // Calculate the mouse offset relative to the draggable div's top-left corner
      this.offsetX =
        e.clientX - this.$refs.draggableDiv.getBoundingClientRect().left;
      this.offsetY =
        e.clientY - this.$refs.draggableDiv.getBoundingClientRect().top;
      // Update style for visual feedback
      this.divStyle.cursor = "grabbing";
      this.divStyle.zIndex = 20; // Bring to front
      console.log(
        `[DRAG] Start - OffsetX: ${this.offsetX}, OffsetY: ${this.offsetY}`
      );
    },

    stopDrag() {
      // Stops the dragging action
      if (!this.isDragging) return; // Prevent running if not dragging
      console.log("[DRAG] stopDrag called.");
      this.isDragging = false;
      // Reset style if the draggable div reference still exists
      if (this.$refs.draggableDiv) {
        this.divStyle.cursor = "grab";
        this.divStyle.zIndex = 10; // Reset z-index
      }
      // Log the final position for debugging
      console.log(
        `[DRAG] Stop - Final Display Pos - Left: ${this.divStyle.left}, Top: ${this.divStyle.top}`
      );
      // Note: Position is NOT reset here, it stays where dropped until 'Add Signature' is clicked
    },

    dragDiv(e) {
      // Handles the movement of the signature box while dragging
      if (!this.isDragging || !this.$refs.draggableDiv || !this.$refs.canvasRef)
        return; // Only run if dragging and refs exist

      // Get canvas boundaries
      const canvasRect = this.$refs.canvasRef.getBoundingClientRect();
      // Calculate the new desired top-left position of the draggable div relative to the canvas
      const newX = e.clientX - canvasRect.left - this.offsetX;
      const newY = e.clientY - canvasRect.top - this.offsetY;

      // Update reactive mouse coordinates (for display/debugging)
      this.mouseX = newX;
      this.mouseY = newY;

      // Update the style of the draggable div to move it
      this.divStyle = {
        ...this.divStyle, // Keep existing styles (like width, height, etc.)
        left: `${newX}px`, // Set new left position
        top: `${newY}px`, // Set new top position
      };
    },

    resetDraggableDivPosition() {
      // Resets the draggable signature box to its initial top-left corner position
      console.log("[METHOD] resetDraggableDivPosition called.");
      // Ensure initialDivStyle is valid before using it
      if (this.initialDivStyle && typeof this.initialDivStyle === "object") {
        this.divStyle = { ...this.initialDivStyle }; // Reset to initial style values
        // Reset tracked mouse coordinates based on initial style
        this.mouseX = parseFloat(this.initialDivStyle.left || "0");
        this.mouseY = parseFloat(this.initialDivStyle.top || "0");
      } else {
        console.error(
          "initialDivStyle is missing or invalid - resetting draggable to default failsafe."
        );
        // Provide a failsafe reset if initialDivStyle is broken
        this.divStyle = {
          ...this.divStyle,
          left: "10px",
          top: "10px",
          cursor: "grab",
          zIndex: 10,
        };
        this.mouseX = 10;
        this.mouseY = 10;
      }
    },

    async addSignature() {
      // Adds signature using OLD custom calculation for coordinates to be stored.
      console.log("[METHOD] addSignature called.");

      try {
        // --- Prerequisite Checks ---
        if (!this.selectedSignataire) {
          alert("Please select a signatory first.");
          return;
        }
        const localSelectedSignataire = this.selectedSignataire; // Capture current value
        if (!localSelectedSignataire || !localSelectedSignataire.email) {
          console.error("[ADD SIG] Selected signatory became null/invalid!");
          alert("Signatory selection error.");
          return;
        }
        if (
          !this.currentDocument ||
          !this.pdf ||
          !this.canvas ||
          !this.$refs.draggableDiv ||
          typeof this.pdf.getPage !== "function"
        ) {
          alert("Cannot add signature: Prerequisites missing or PDF invalid.");
          return;
        }
        if (this.canvas.width <= 0 || this.canvas.height <= 0) {
          alert("Canvas size invalid.");
          return;
        }
        // --- End Checks ---

        const docId = this.currentDocument.docId;
        const selectedEmail = localSelectedSignataire.email; // Use captured value

        // --- CHECK: One Signature Per Signatory Per Document ---
        const currentSignaturesForDoc = this.signaturePositions[docId] || [];
        const alreadyHasSignature = currentSignaturesForDoc.some(
          (sig) => sig && sig.email === selectedEmail
        );
        if (alreadyHasSignature) {
          const name =
            `${localSelectedSignataire.nom || ""} ${
              localSelectedSignataire.prenom || ""
            }`.trim() || selectedEmail;
          alert(
            `${name} already signed Doc ID: ${docId}. Remove existing signature first.`
          );
          console.warn(
            `[ADD SIG] Duplicate signature prevented for ${selectedEmail} on doc ${docId}`
          );
          return;
        }
        // --- END CHECK ---

        const canvasRect = this.$refs.canvasRef.getBoundingClientRect();
        const divRect = this.$refs.draggableDiv.getBoundingClientRect();
        // Calculate DISPLAY coordinates (pixel offset from canvas corner)
        const displayX = divRect.left - canvasRect.left;
        const displayY = divRect.top - canvasRect.top;
        console.log(
          `[ADD SIG] Calculated Display Coords: x=${displayX.toFixed(
            1
          )}, y=${displayY.toFixed(1)}`
        );

        // --- Boundary Check (uses display coordinates and tolerance) ---
        const isWithinBounds =
          displayX >= -BOUNDARY_TOLERANCE &&
          displayY >= -BOUNDARY_TOLERANCE &&
          displayX + SIGNATURE_BOX_WIDTH <=
            this.canvas.width + BOUNDARY_TOLERANCE &&
          displayY + SIGNATURE_BOX_HEIGHT <=
            this.canvas.height + BOUNDARY_TOLERANCE;
        if (!isWithinBounds) {
          alert(
            `Signature must be placed mostly within the page (allows ${BOUNDARY_TOLERANCE}px overlap).`
          );
          console.warn(
            `[ADD SIG] Boundary check failed. Pos:(${displayX.toFixed(
              0
            )}, ${displayY.toFixed(0)}), Canvas: ${this.canvas.width}x${
              this.canvas.height
            }`
          );
          return;
        }
        console.log("[ADD SIG] Boundary check OK.");
        // --- END Boundary Check ---

        // --- ***** USE OLD COORDINATE CALCULATION LOGIC ***** ---
        console.log("[ADD SIG] Applying OLD coordinate calculation logic...");
        const relativeX_old = displayX; // Use displayX for relative pixel offset X
        const relativeY_old = displayY; // Use displayY for relative pixel offset Y

        // Calculate scaling factors based on internal canvas resolution vs displayed size
        const scaleX =
          canvasRect.width > 0 ? this.canvas.width / canvasRect.width : 1;
        const scaleY =
          canvasRect.height > 0 ? this.canvas.height / canvasRect.height : 1;
        console.log(
          `[ADD SIG] Old logic scaling factors: scaleX=${scaleX.toFixed(
            3
          )}, scaleY=${scaleY.toFixed(3)}`
        );
        console.log(
          `[ADD SIG] Canvas Internal Dims: W=${this.canvas.width}, H=${
            this.canvas.height
          }. Canvas Display Dims: W=${canvasRect.width.toFixed(
            1
          )}, H=${canvasRect.height.toFixed(1)}`
        );

        // Apply old calculation for 'internal' coordinates
        const x_old_internal = relativeX_old * scaleX;
        // IMPORTANT: This Y calculation is custom, likely inverted and offset from standard PDF coordinates
        const y_old_internal = this.canvas.height - relativeY_old * scaleY; // <<< Your specific formula
        console.log(
          `[ADD SIG] Old internal coords calc: x=${x_old_internal.toFixed(
            2
          )}, y=${y_old_internal.toFixed(
            2
          )} (formula: CanvasH - (RelY * scaleY) - 80)`
        );

        // Apply final division by component scale factor (0.75) as in original logic
        const storedPdfX = x_old_internal / this.scale;
        const storedPdfY = y_old_internal / this.scale;
        console.log(
          `[ADD SIG] FINAL COORDS TO STORE (Old Logic / Scale ${
            this.scale
          }): x=${storedPdfX.toFixed(1)}, y=${storedPdfY.toFixed(1)}`
        );
        // --- ***** END OLD COORDINATE CALCULATION LOGIC ***** ---

        // --- Create Signature Data Object ---
        if (!localSelectedSignataire || !localSelectedSignataire.email) {
          // Re-check
          console.error(
            "[ADD SIG] Signatory null before creating data object!"
          );
          return;
        }
        const signatureData = {
          uniqueId:  Math.random(),
          docId: docId,
          email: selectedEmail,
          nom: localSelectedSignataire.nom,
          prenom: localSelectedSignataire.prenom,

          page: this.currentPage,
          
          pdfX: parseFloat(storedPdfX.toFixed(2)),
          pdfY: parseFloat(storedPdfY.toFixed(2)) - 80,
          // ** Still store displayX/Y for rendering the visual marker **
          displayX: parseFloat(displayX.toFixed(2)),
          displayY: parseFloat(displayY.toFixed(2)),
        };
        console.log(
          "[ADD SIG] Prepared Signature Data (using old logic for pdfX/Y):",
          signatureData
        );
        // --- END Create Data ---

        // --- Update signaturePositions Reactively ---
        const newSignaturesForDoc = [...currentSignaturesForDoc, signatureData];
        this.signaturePositions = {
          ...this.signaturePositions,
          [docId]: newSignaturesForDoc,
        };
        console.log(
          `[ADD SIG] Updated state. Total for doc ${docId}: ${this.signaturePositions[docId].length}`
        );
        // --- END Update State ---

        this.$emit("signature-positions", this.signaturePositions);
        this.resetDraggableDivPosition();
        console.log(
          "========= addSignature Completed Successfully (Using Old Calc) ========="
        );
      } catch (error) {
        console.error(
          "!!!!!!!!! Unhandled Error Caught within addSignature !!!!!!!!!!",
          error
        );
        alert(
          "An unexpected error occurred while adding the signature. Check console."
        );
      }
    },

    removeSignature(signatureToRemove) {
      // Removes a signature based on the passed signature object
      console.log(
        "[METHOD] removeSignature called for uniqueId:",
        signatureToRemove?.uniqueId
      );
      // Validate the input object and necessary properties
      if (
        !signatureToRemove ||
        !signatureToRemove.docId ||
        !this.signaturePositions[signatureToRemove.docId] ||
        !signatureToRemove.uniqueId
      ) {
        console.warn(
          "[REMOVE SIG] Invalid signature data provided for removal (missing docId or uniqueId)."
        );
        return;
      }

      const docId = signatureToRemove.docId;
      const signaturesForDoc = this.signaturePositions[docId]; // Get current array

      // Filter out the signature matching the uniqueId, creating a new array
      const updatedSignatures = signaturesForDoc.filter(
        (sig) => sig.uniqueId !== signatureToRemove.uniqueId
      );

      // Check if the array length changed (meaning the signature was found and removed)
      if (updatedSignatures.length < signaturesForDoc.length) {
        console.log(
          `[REMOVE SIG] Removing signature: ${signatureToRemove.uniqueId}`
        );
        // --- Update signaturePositions reactively by replacing the array ---
        this.signaturePositions = {
          ...this.signaturePositions, // Keep signatures for other documents
          [docId]: updatedSignatures, // Set the new filtered array for this document
        };
        // --- ---
        console.log(
          `[REMOVE SIG] Signature removed. Remaining for doc ${docId}: ${updatedSignatures.length}`
        );
        // Emit the updated complete signature data
        this.$emit("signature-positions", this.signaturePositions);
        console.log(
          "[EMIT] Emitted 'signature-positions' after removal."
        );
      } else {
        // Log if the signature wasn't found (uniqueId didn't match)
        console.warn(
          "[REMOVE SIG] Signature to remove not found via uniqueId:",
          signatureToRemove.uniqueId
        );
      }
    },
  }, // End Methods // End Methods
}; // End Export Default
</script>

<style scoped>
.no-select {
  user-select: none;
  -webkit-user-select: none;
  -moz-user-select: none;
  -ms-user-select: none;
}

.signature-div {
  width: 150px; /* Fixed Width */
  height: 60px; /* Fixed Height */
  background-color: rgba(240, 240, 240, 0.9);
  box-shadow: 1px 1px 3px rgba(0, 0, 0, 0.2);
  border: 1px solid black;
  cursor: default; /* Static div is not draggable */
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  overflow: hidden; /* Prevent content spillover */
  z-index: 5; /* Below draggable div */
  position: absolute; /* Needed for left/top */
}

.relative {
  position: relative; /* Allows absolute positioning of children */
}

button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
</style>
