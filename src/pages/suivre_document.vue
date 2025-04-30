<template>
  <div class="flex flex-col justify-center w-full px-4 sm:px-6 lg:px-8 py-6 bg-gray-50 min-h-screen">
    <div class="min-h-screen block">
      <div class="mx-4">
        <h1 class="text-center text-xl sm:text-2xl font-extrabold mb-6 sm:mb-8 text-gray-800">
          Historique des demandes envoyées
        </h1>
      </div>

      <div class="mb-6 px-4 sm:px-0">
        <div class="flex flex-col sm:flex-row sm:items-end flex-wrap gap-4">
          <div class="flex flex-col max-w-[250px] flex-1">
            <label for="FROM" class="text-sm font-medium text-gray-700 mb-1">Date de début</label>
            <input
              type="date"
              id="FROM"
              class="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
              @change="onFromDateChange($event.target.value)"
              v-model="fromDate"
            />
          </div>

          <div class="flex flex-col max-w-[250px] flex-1">
            <label for="TO" class="text-sm font-medium text-gray-700 mb-1">Date de fin</label>
            <input
              type="date"
              id="TO"
              :min="fromDate"
              class="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
              @change="onToDateChange($event.target.value)"
              v-model="toDate"
            />
          </div>

          <div class="flex flex-col min-w-[150px]">
            <label for="statusSelect" class="text-sm font-medium text-gray-700 mb-1">État</label>
            <select
              id="statusSelect"
              class="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
              @change="onStatusChange($event.target.value)"
              v-model="selectedStatus"
            >
              <option value="Etat">Tous</option>
              <option value="SIGNED">Signé</option>
              <option value="CONFIGURED">En attente</option>
              <option value="REJECTED">Rejeté</option>
              <option value="Created">Créé</option>
            </select>
          </div>

          <div class="flex items-center justify-center sm:justify-end shrink-0 mt-4 sm:mt-0 sm:ml-auto">
            <button
              @click="goToPreviousPage"
              :disabled="currentPage === 1"
              class="btn-pagination"
              aria-label="Previous Page"
            >
              <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24">
                <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m15 19-7-7 7-7"/>
              </svg>
            </button>
            <span class="text-sm font-medium text-gray-700 mx-3">
              {{ currentPage }} / {{ totalPages > 0 ? totalPages : 1 }}
            </span>
            <button
              @click="goToNextPage"
              :disabled="currentPage >= totalPages"
              class="btn-pagination"
              aria-label="Next Page"
            >
              <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24">
                <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m9 5 7 7-7 7"/>
              </svg>
            </button>
          </div>
        </div>
      </div>

      <div class="fixed top-4 left-1/2 transform -translate-x-1/2 z-50 space-y-3 w-96 max-w-full">
        <div
          v-for="alert in alerts"
          :key="alert.id"
          :class="{
            'bg-teal-100 border-teal-500': alert.type === 'success',
            'bg-red-100 border-red-500': alert.type === 'error',
            'bg-yellow-100 border-yellow-500': alert.type === 'warning',
            'bg-blue-100 border-blue-500': alert.type === 'info',
          }"
          class="border-l-4 rounded-lg p-4 shadow-lg"
          role="alert"
        >
          <div class="flex">
            <div class="shrink-0">
              <span
                :class="{
                  'bg-teal-500 text-white': alert.type === 'success',
                  'bg-red-500 text-white': alert.type === 'error',
                  'bg-yellow-500 text-white': alert.type === 'warning',
                  'bg-blue-500 text-white': alert.type === 'info',
                }"
                class="inline-flex justify-center items-center size-8 rounded-full"
              >
                <svg class="shrink-0 size-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path v-if="alert.type === 'success'" d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z"/>
                  <path v-if="alert.type === 'success'" d="m9 12 2 2 4-4"/>
                  <path v-if="alert.type === 'error'" d="M18 6 6 18"/>
                  <path v-if="alert.type === 'error'" d="m6 6 12 12"/>
                  <path v-if="alert.type === 'warning'" d="m21.73 18-8-14a2 2 0 0 0-3.46 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/>
                  <path v-if="alert.type === 'warning'" d="M12 9v4"/>
                  <path v-if="alert.type === 'warning'" d="M12 17h.01"/>
                  <path v-if="alert.type === 'info'" d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z"/>
                  <path v-if="alert.type === 'info'" d="M12 16v-4"/>
                  <path v-if="alert.type === 'info'" d="M12 8h.01"/>
                </svg>
              </span>
            </div>
            <div class="ms-3">
              <h3 class="text-gray-800 font-semibold">
                {{ alert.title || (alert.type === 'success' ? 'Succès' : alert.type === 'error' ? 'Erreur' : alert.type === 'warning' ? 'Attention' : 'Information') }}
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
                'text-red-800 hover:bg-red-200': alert.type === 'error',
                'text-yellow-800 hover:bg-yellow-200': alert.type === 'warning',
                'text-blue-800 hover:bg-blue-200': alert.type === 'info',
              }"
            >
              <span class="sr-only">Close</span>
              <svg class="shrink-0 size-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M18 6 6 18"/>
                <path d="m6 6 12 12"/>
              </svg>
            </button>
          </div>
        </div>
      </div>

      <div v-if="isLoading" class="text-center py-16">
        <div class="animate-spin rounded-full h-10 w-10 border-b-2 border-blue-500 mx-auto mb-3"></div>
        <p class="text-gray-500">Chargement de l'historique...</p>
      </div>

      <div v-else-if="paginatedTransactions.length === 0" class="text-center py-16 text-gray-500 bg-white border border-gray-200 rounded-lg shadow-sm mt-4">
        <p>{{ noDataMessage }}</p>
      </div>

      <div v-else class="grid grid-cols-1 md:grid-cols-1 gap-4 lg:gap-6">
        <div
          v-for="transaction in paginatedTransactions"
          :key="transaction.transId"
          class="bg-white border border-gray-200 rounded-lg shadow-sm hover:shadow-md transition-shadow duration-200 flex flex-col"
        >
          <div
            class="flex items-center justify-between p-3 bg-gray-50/70 cursor-pointer hover:bg-gray-100 transition-colors duration-150"
            @click="toggleExpand(transaction.transId)"
            role="button"
            :aria-expanded="isExpanded(transaction.transId)"
            :aria-controls="`details-${transaction.transId}`"
          >
            <div class="flex items-center gap-3 min-w-0">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke-width="1.5"
                stroke="currentColor"
                :class="[
                  'w-5 h-5 text-gray-400 transition-transform duration-200 shrink-0',
                  isExpanded(transaction.transId) ? 'rotate-180' : '',
                ]"
              >
                <path stroke-linecap="round" stroke-linejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5"/>
              </svg>
              <div>
                <span class="font-semibold text-sm text-gray-800 block truncate" :title="getRequestTitle(transaction)">
                  {{ getRequestTitle(transaction) }}</span>
                <span class="text-xs text-gray-500 block">{{ formatDate(transaction.dateTime) }}</span>
              </div>
            </div>
            <span
              :class="[
                'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium shrink-0',
                statusClass(transaction.status),
              ]"
            >
              {{ mapStatus(transaction.status) }}
            </span>
          </div>

          <transition @enter="onAccordionEnter" @leave="onAccordionLeave">
            <div
              v-show="isExpanded(transaction.transId)"
              :id="`details-${transaction.transId}`"
              class="border-t border-gray-200 overflow-hidden accordion-content"
            >
              <div class="p-4">
                <div class="mb-4">
                  <h4 class="text-xs font-medium text-gray-500 uppercase mb-1.5">
                    Documents ({{ transaction.pdfs?.length || 0 }})
                  </h4>
                  <ul
                    v-if="transaction.pdfs && transaction.pdfs.length > 0"
                    class="list-none text-sm text-gray-700 space-y-1.5"
                  >
                    <li
                      v-for="(pdf, idx) in transaction.pdfs"
                      :key="pdf.pdfId || idx"
                      class="flex items-center justify-between gap-2"
                    >
                      <div class="flex items-center gap-1 min-w-0">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke-width="1.5"
                          stroke="currentColor"
                          class="w-4 h-4 text-red-500 shrink-0"
                        >
                          <path stroke-linecap="round" stroke-linejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H8.25m2.25 0H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 0 0-9-9Z"/>
                        </svg>
                        <span class="truncate" :title="pdf.name">{{ pdf.name || "Nom Inconnu" }}</span>
                      </div>
                      <button
                        @click="downloadDocument(transaction.transId, pdf.pdfId, pdf.name)"
                        class="btn-action-icon text-blue-500"
                        title="Télécharger ce document (ZIP)"
                      >
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke-width="1.5"
                          stroke="currentColor"
                          class="w-4 h-4"
                        >
                          <path stroke-linecap="round" stroke-linejoin="round" d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5M16.5 12 12 16.5m0 0L7.5 12m4.5 4.5V3"/>
                        </svg>
                      </button>
                    </li>
                  </ul>
                  <p v-else class="text-xs italic text-gray-400">Aucun document</p>
                </div>

                <div>
                  <h4 class="text-xs font-medium text-gray-500 uppercase mb-1.5">
                    Signataires ({{ transaction.signersInfo?.length || 0 }})
                  </h4>
                  <div class="space-y-2">
                    <div
                      v-for="(signerInfo, idx) in transaction.signersInfo || []"
                      :key="signerInfo.email || idx"
                      class="text-sm border-l-2 pl-2"
                      :class="statusBorderClass(signerInfo.statut)"
                    >
                      <div class="flex items-center justify-between gap-2">
                        <span class="font-medium text-gray-700 truncate" :title="getSignerTooltip(signerInfo)">
                          {{ getSignerFullName(signerInfo) }}</span>
                        <span
                          :class="[
                            'inline-flex items-center px-1.5 py-0.5 rounded-full text-xxs font-medium',
                            statusClass(signerInfo.statut),
                          ]"
                        >
                          {{ mapStatus(signerInfo.statut) }}
                        </span>
                      </div>
                      <div class="text-xs text-gray-500 mt-0.5 flex items-center gap-x-1 flex-wrap">
                        <span v-if="signerInfo.signingTime">{{ formatDate(signerInfo.signingTime, true) }}</span>
                        <span v-if="signerInfo.signingTime && signerInfo.statut === 'REJECTED' && signerInfo.refusalReason">-</span>
                        <button
                          v-if="signerInfo.statut === 'REJECTED' && signerInfo.refusalReason"
                          @click="openRejectionModal(signerInfo)"
                          class="text-red-500 hover:text-red-700 inline-flex items-center gap-1 hover:underline"
                          title="Voir la raison du rejet"
                        >
                          Raison
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke-width="1.5"
                            stroke="currentColor"
                            class="w-4 h-4"
                          >
                            <path stroke-linecap="round" stroke-linejoin="round" d="M11.25 11.25l.041-.02a.75.75 0 011.063.852l-.708 2.836a.75.75 0 001.063.853l.041-.021M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9-3.75h.008v.008H12V8.25z" />
                          </svg>
                        </button>
                      </div>
                    </div>
                    <div v-if="!transaction.signersInfo || transaction.signersInfo.length === 0" class="text-xs italic text-gray-400">
                      Aucun signataire
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </transition>

          <div class="p-3 border-t border-gray-100 bg-gray-50 rounded-b-lg flex items-center justify-end gap-2">

            <button
              @click="downloadAllPdfs(transaction.transId)"
              class="btn-action-icon text-blue-600"
              title="Télécharger tous les documents (ZIP)"
            >
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-5 h-5">
                <path stroke-linecap="round" stroke-linejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3" />
              </svg>
              <span class="sr-only">Télécharger ZIP</span>
            </button>

            <button
              @click="viewRequestDetails(transaction.transId)"
              class="btn-action-icon text-blue-600"
              title="Paramètres"
            >
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-5 h-5">
                <path stroke-linecap="round" stroke-linejoin="round" d="M9.594 3.94c.09-.542.56-.94 1.11-.94h2.593c.55 0 1.02.398 1.11.94l.213 1.281c.063.374.313.686.645.87.074.04.147.083.22.127.324.196.72.257 1.075.124l1.217-.456a1.125 1.125 0 011.37.49l1.296 2.247a1.125 1.125 0 01-.26 1.431l-1.003.827c-.293.24-.438.613-.431.992a6.759 6.759 0 010 .255c-.007.378.138.75.43.99l1.005.828c.424.35.534.954.26 1.43l-1.298 2.247a1.125 1.125 0 01-1.369.491l-1.217-.456c-.355-.133-.75-.072-1.076.124a6.57 6.57 0 01-.22.128c-.331.183-.581.495-.644.869l-.213 1.28c-.09.543-.56.941-1.11.941h-2.594c-.55 0-1.02-.398-1.11-.94l-.213-1.281c-.062-.374-.312-.686-.644-.87a6.52 6.52 0 01-.22-.127c-.325-.196-.72-.257-1.076-.124l-1.217.456a1.125 1.125 0 01-1.369-.49l-1.297-2.247a1.125 1.125 0 01.26-1.431l1.004-.827c.292-.24.437-.613.43-.992a6.932 6.932 0 010-.255c.007-.378-.138-.75-.43-.99l-1.004-.828a1.125 1.125 0 01-.26-1.43l1.297-2.247a1.125 1.125 0 011.37-.491l1.216.456c.356.133.751.072 1.076-.124.072-.044.146-.087.22-.128.332-.183.582-.495.644-.869l.214-1.281z"/>
                <path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/>
              </svg>
            </button>
          </div>
        </div>
      </div>

      <div v-if="totalPages > 1" class="flex items-center justify-center mt-6">
        <button
          @click="goToPreviousPage"
          :disabled="currentPage === 1"
          class="btn-pagination"
          aria-label="Previous Page"
        >
          <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24">
            <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m15 19-7-7 7-7"/>
          </svg>
        </button>
        <span class="text-sm font-medium text-gray-700 mx-3">
          {{ currentPage }} / {{ totalPages }}
        </span>
        <button
          @click="goToNextPage"
          :disabled="currentPage >= totalPages"
          class="btn-pagination"
          aria-label="Next Page"
        >
          <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24">
            <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m9 5 7 7-7 7"/>
          </svg>
        </button>
      </div>
    </div>

    <!-- Download Modal Removed as per request -->

    <div v-if="showRejectionModal" class="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-60 p-4" @click.self="showRejectionModal = false">
      <div class="bg-white rounded-lg shadow-xl w-full max-w-md" role="dialog" aria-modal="true" aria-labelledby="rejection-modal-title">
        <div class="flex justify-between items-center p-4 border-b">
          <h3 id="rejection-modal-title" class="text-lg font-semibold text-gray-800">
            Raison du Rejet
          </h3>
          <button @click="showRejectionModal = false" class="text-gray-400 hover:text-gray-600">
             <span class="sr-only">Fermer</span>
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-6 h-6">
              <path stroke-linecap="round" stroke-linejoin="round" d="M9.75 9.75l4.5 4.5m0-4.5l-4.5 4.5M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </button>
        </div>
        <div class="p-5">
          <p class="text-sm text-gray-600 mb-1">
            Rejeté par :
            <span class="font-medium text-gray-800">{{ getSignerFullName(currentRejectionDetails) }}</span>
          </p>
          <p class="text-sm text-gray-600 mb-2">
            Email :
            <span class="font-medium text-gray-800">{{ getSignerEmail(currentRejectionDetails) }}</span>
          </p>
          <p class="text-sm text-gray-600 mb-1">Raison :</p>
          <p class="text-sm text-gray-800 bg-gray-100 p-3 rounded min-h-[50px] whitespace-pre-wrap">
            {{ currentRejectionDetails?.refusalReason || "Aucun commentaire fourni." }}
          </p>
        </div>
        <div class="flex justify-end items-center p-4 bg-gray-50 rounded-b-lg">
          <button @click="showRejectionModal = false" class="btn-secondary">Fermer</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { format, parseISO, isValid } from "date-fns";
import { fr } from "date-fns/locale";
import instance from "../util/axios";

export default {
  name: "DemandeHistoriqueCardView",
  data() {
    return {
      isLoading: true,
      transactions: [],
      alerts: [],
      showRejectionModal: false, // Keep rejection modal state
      currentRejectionDetails: null, // Keep rejection details state
      currentPage: 1,
      itemsParPage: 9,
      fromDate: null,
      toDate: null,
      selectedStatus: "Etat",
      expandedTransactions: {},
    };
  },
  computed: {
    processedTransactions() {
      return this.transactions
        .filter((transaction) => {
          if (!transaction?.dateTime) return false;
          try {
            const transactionDate = parseISO(transaction.dateTime);
            if (!isValid(transactionDate)) return false;
            const from = this.fromDate ? new Date(this.fromDate) : null;
            const to = this.toDate ? new Date(this.toDate) : null;
            if (to) to.setHours(23, 59, 59, 999);
            const dateCondition = (!from || transactionDate >= from) && (!to || transactionDate <= to);
            const statusCondition = this.selectedStatus === "Etat" || transaction.status === this.selectedStatus;
            return dateCondition && statusCondition;
          } catch (e) {
            console.error("Error processing transaction date:", e);
            return false;
          }
        })
        .sort((a, b) => parseISO(b.dateTime) - parseISO(a.dateTime));
    },
    paginatedTransactions() {
      const startIndex = (this.currentPage - 1) * this.itemsParPage;
      return this.processedTransactions.slice(startIndex, startIndex + this.itemsParPage);
    },
    totalPages() {
      if (!this.processedTransactions || this.processedTransactions.length === 0) return 1;
      return Math.ceil(this.processedTransactions.length / this.itemsParPage);
    },
    noDataMessage() {
      if (this.isLoading) return "";
      if (!this.transactions || this.transactions.length === 0) return "Aucune demande d'envoi trouvée.";
      if (this.processedTransactions.length === 0 && (this.fromDate || this.toDate || this.selectedStatus !== "Etat")) {
        return "Aucune demande ne correspond à vos filtres.";
      }
      if (this.transactions.length > 0 && this.processedTransactions.length === 0 && !(this.fromDate || this.toDate || this.selectedStatus !== "Etat")) {
        return "Aucune demande d'envoi dans l'historique.";
      }
      return "";
    },
  },
  methods: {
    addAlert(type, message, title = '') {
      const id = Date.now();
      this.alerts.push({ id, type, message, title });
      setTimeout(() => this.removeAlert(id), 5000);
    },
    removeAlert(id) {
      this.alerts = this.alerts.filter(alert => alert.id !== id);
    },
    async fetchHistory() {
      this.isLoading = true;
      this.transactions = [];
      try {
        const response = await instance.get("/api/Transaction/GetTransactions");
        if (response.data && Array.isArray(response.data)) {
          this.transactions = response.data;
          if (this.transactions.length === 0) {
             this.addAlert('info', 'Aucune demande trouvée dans l\'historique.');
          }
        } else {
          this.transactions = [];
          this.addAlert('warning', 'Aucune donnée disponible ou format inattendu.');
        }
      } catch (error) {
        console.error("Erreur lors du chargement de l'historique:", error);
        this.addAlert('error', 'Erreur lors du chargement de l\'historique.');
        this.transactions = [];
      } finally {
        this.isLoading = false;
        this.resetToFirstPage();
      }
    },
    isExpanded(transId) {
      return !!this.expandedTransactions[transId];
    },
    toggleExpand(transId) {
        this.expandedTransactions = {
            ...this.expandedTransactions,
            [transId]: !this.expandedTransactions[transId]
        };
    },
    // openDownloadModal method removed as it's no longer used
    // downloadAttestation method removed as it's no longer used
    downloadDocument(transId, pdfId, pdfName) {
      const fallbackFilename = `Document_${transId}_${pdfId}.zip`;
      const filename = pdfName ? `${pdfName.replace(/\.[^/.]+$/, "")}.zip` : fallbackFilename;
      const endpoint = `/api/Pdfs/${transId}/download-zip/${pdfId}`;
      this.addAlert('info', `Préparation du téléchargement pour ${pdfName || 'document'}...`);
      instance({ url: endpoint, method: "GET", responseType: "blob" })
        .then((response) => {
          if (response.status !== 200) throw new Error(`Erreur serveur: ${response.status}`);
          const blob = new Blob([response.data], { type: response.headers["content-type"] || "application/zip" });
          const url = window.URL.createObjectURL(blob);
          const link = document.createElement("a");
          link.href = url;
          link.setAttribute("download", filename);
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
          window.URL.revokeObjectURL(url);
          this.addAlert('success', 'Document téléchargé avec succès.');
        })
        .catch((error) => {
          console.error("Erreur téléchargement document:", error);
          this.addAlert('error', `Erreur lors du téléchargement: ${error.message}`);
        });
    },
    downloadAllPdfs(transId) {
        const filename = `Transaction_${transId.substring(0,8)}_Documents.zip`;
        const endpoint = `/api/Pdfs/${transId}/download-zip`;
        this.addAlert('info', `Préparation du téléchargement de tous les documents pour la transaction ${transId.substring(0,6)}...`);
        instance({ url: endpoint, method: "GET", responseType: "blob" })
            .then((response) => {
                if (response.status !== 200) throw new Error(`Erreur serveur: ${response.status}`);
                const blob = new Blob([response.data], { type: response.headers["content-type"] || "application/zip" });
                const url = window.URL.createObjectURL(blob);
                const link = document.createElement("a");
                link.href = url;
                link.setAttribute("download", filename);
                document.body.appendChild(link);
                link.click();
                document.body.removeChild(link);
                window.URL.revokeObjectURL(url);
                this.addAlert('success', 'Tous les documents téléchargés avec succès.');
            })
            .catch((error) => {
                console.error("Erreur téléchargement tous documents:", error);
                this.addAlert('error', `Erreur lors du téléchargement groupé: ${error.message}. Vérifiez si l'endpoint est correct.`);
            });
    },
    openRejectionModal(signerInfo) {
      this.currentRejectionDetails = signerInfo;
      this.showRejectionModal = true;
    },
    viewRequestDetails(transId) {
        this.addAlert('info', `Affichage des détails pour la demande ${transId.substring(0, 6)}...`);
        // Placeholder: Add navigation logic if needed, e.g.:
        // this.$router.push({ name: 'RequestDetails', params: { id: transId } });
    },
    goToPreviousPage() {
      if (this.currentPage > 1) this.currentPage--;
    },
    goToNextPage() {
      if (this.currentPage < this.totalPages) this.currentPage++;
    },
    onFromDateChange(date) {
      this.fromDate = date;
      this.resetToFirstPage();
    },
    onToDateChange(date) {
      this.toDate = date;
      if (this.fromDate && this.toDate && this.toDate < this.fromDate) {
        this.addAlert('error', 'La date de fin doit être postérieure à la date de début.');
        this.toDate = "";
      }
      this.resetToFirstPage();
    },
    onStatusChange(status) {
      this.selectedStatus = status;
      this.resetToFirstPage();
    },
    resetToFirstPage() {
      this.currentPage = 1;
    },
    formatDate(dateString, includeTime = false) {
      if (!dateString) return "-";
      try {
        const date = parseISO(dateString);
        if (!isValid(date)) throw new Error("Invalid date");
        const formatString = includeTime ? "dd/MM/yyyy HH:mm" : "dd/MM/yyyy";
        return format(date, formatString, { locale: fr });
      } catch (e) {
        console.warn("Could not format date:", dateString, e);
        return dateString;
      }
    },
    mapStatus(backendStatus) {
      switch (backendStatus?.toUpperCase()) {
        case "CONFIGURED": return "En attente";
        case "SIGNED": return "Signé";
        case "REJECTED": return "Rejeté";
        case "CREATED": return "Créé";
        default: return backendStatus || "Inconnu";
      }
    },
    statusClass(backendStatus) {
      switch (backendStatus?.toUpperCase()) {
        case "SIGNED": return "bg-green-100 text-green-700 border border-green-300";
        case "REJECTED": return "bg-red-100 text-red-700 border border-red-300";
        case "CONFIGURED": return "bg-yellow-100 text-yellow-700 border border-yellow-300";
        case "CREATED": return "bg-blue-100 text-blue-700 border border-blue-300";
        default: return "bg-gray-100 text-gray-600 border border-gray-200";
      }
    },
    statusBorderClass(backendStatus) {
      switch (backendStatus?.toUpperCase()) {
        case "SIGNED": return "border-l-green-500";
        case "REJECTED": return "border-l-red-500";
        case "CONFIGURED": return "border-l-yellow-500";
        case "CREATED": return "border-l-blue-500";
        default: return "border-l-gray-300";
      }
    },
    getRequestTitle(transaction) {
      if (transaction.pdfs && transaction.pdfs.length === 1) {
        return transaction.pdfs[0].name || `Demande ${transaction.transId.substring(0, 6)}`;
      }
      if (transaction.pdfs && transaction.pdfs.length > 1) {
        return `Demande groupée (${transaction.pdfs.length} docs)`;
      }
      return `Demande ${transaction.transId.substring(0, 6)}`;
    },
    getSignerFullName(signerInfo) {
      if (!signerInfo) return "Info manquante";
      return `${signerInfo.nom || ""} ${signerInfo.prenom || ""}`.trim() || "Signataire Invité/Inconnu";
    },
    getSignerEmail(signerInfo) {
      return signerInfo?.email || "Email Inconnu";
    },
    getSignerTooltip(signerInfo) {
      const name = this.getSignerFullName(signerInfo);
      const email = this.getSignerEmail(signerInfo);
      return `${name} (${email})`;
    },
    // canDownloadAttestation removed as it's no longer used
    onAccordionEnter(el, done) {
        el.style.height = '0';
        el.style.overflow = 'hidden';
        requestAnimationFrame(() => {
            el.style.height = el.scrollHeight + 'px';
            el.style.transition = 'height 0.3s ease-in-out';
            el.addEventListener('transitionend', () => {
              el.style.height = ''; // Reset height after transition
              done();
            }, { once: true });
        });
    },
    onAccordionLeave(el, done) {
        el.style.height = el.scrollHeight + 'px';
        el.style.overflow = 'hidden';
        requestAnimationFrame(() => {
            el.style.height = '0';
            el.style.transition = 'height 0.3s ease-in-out';
             el.addEventListener('transitionend', done, { once: true });
        });
    },
  },
  created() {
    this.fetchHistory();
  },
};
</script>

<style scoped>
input[type="date"]:focus,
select:focus {
  border-color: #3b82f6;
  box-shadow: 0 0 0 1px #3b82f6;
  outline: none;
}
.text-xxs {
  font-size: 0.65rem;
  line-height: 0.9rem;
}
.btn-pagination {
  @apply flex items-center justify-center p-2 h-9 w-9 rounded-md text-gray-600 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-150;
}
.btn-action-icon {
  @apply p-1 rounded inline-flex items-center justify-center align-middle hover:bg-gray-200 transition-colors duration-150;
}
.btn-secondary {
  @apply py-2 px-4 rounded-md text-sm font-medium bg-white border border-gray-300 text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors duration-150;
}
.btn-primary {
  @apply py-2 px-4 rounded-md text-sm font-medium bg-blue-600 text-white hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors duration-150;
}
.accordion-content {
 /* Height transition is handled by JS hooks */
}
.whitespace-pre-wrap {
  white-space: pre-wrap;
  word-break: break-word;
}
</style>