<template>
  <div class="flex flex-col justify-center w-full">
    <div class="block">
      <div class="mx-4">
        <h1 class="text-center text-2xl font-extrabold">Historique des demandes envoyées</h1>
      </div>
      <div class="mx-4 mb-4 flex flex-col justify-center items-center">
        <div class="flex justify-between w-full">
          <div class="flex justify-start">
            <div class="flex justify-start my-4 items-end">
              <div class="block mx-2">
                <h1 class="text-gray-500">Date de début:</h1>
                <input
                  type="date"
                  id="FROM"
                  class="py-2 px-4 block w-full border border-gray-200 rounded-lg text-lg focus:border-blue-500 focus:ring-blue-500 text-gray-600"
                  @change="onFromDateChange($event.target.value)"
                />
              </div>
              <div class="block mx-2">
                <h1 class="text-gray-500">Date de fin:</h1>
                <input
                  type="date"
                  id="TO"
                  class="py-2 px-4 block w-full border border-gray-200 rounded-lg text-lg focus:border-blue-500 focus:ring-blue-500 text-gray-600"
                  @change="onToDateChange($event.target.value)"
                />
              </div>
              <div class="flex items-start">
                <select
                  class="py-3 px-8 block w-full border border-gray-200 rounded-lg text-sm focus:border-blue-500 focus:ring-blue-500 disabled:opacity-50 disabled:pointer-events-none h-full"
                  @change="onStatusChange($event.target.value)"
                >
                  <option selected value="Etat">Etat</option>
                  <option value="Signé">Signé</option>
                  <option value="En attente">En attente</option>
                  <option value="Rejeté">Rejeté</option>
                </select>
              </div>
            </div>
          </div>

          <div class="flex items-end justify-center my-4">
            <button
              @click="goToPreviousPage"
              :disabled="currentPage === 1"
              class="flex items-center justify-center px-3 h-8"
              :class="{ 'opacity-50 cursor-not-allowed': currentPage === 1 }"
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
            <span class="text-sm text-gray-700 mx-4 my-2">
              {{ currentPage }} sur {{ totalPages }}
            </span>
            <button
              @click="goToNextPage"
              :disabled="currentPage === totalPages"
              class="flex items-center justify-center px-3 h-8"
              :class="{
                'opacity-50 cursor-not-allowed': currentPage === totalPages,
              }"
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
        <div class="border rounded-lg overflow-hidden">
          <table class="min-w-full divide-y divide-gray-200">
            <thead class="bg-[#3498DB]">
              <tr>
                <th
                  class="px-6 py-3 text-start text-xs font-medium text-gray-100 uppercase"
                >
                  Date
                </th>
                <th
                  class="px-6 py-3 text-start text-xs font-medium text-gray-100 uppercase"
                >
                  Document
                </th>
                <th
                  class="px-6 py-3 text-start text-xs font-medium text-gray-100 uppercase"
                >
                  Nom de Document
                </th>
               
                <th
                  class="px-6 py-3 text-start text-xs font-medium text-gray-100 uppercase"
                >
                  Signataires
                </th>
                <th
                  class="px-6 py-3 text-start text-xs font-medium text-gray-100 uppercase"
                >
                  Emails
                </th>
                <th
                  class="px-6 py-3 text-start text-xs font-medium text-gray-100 uppercase"
                >
                  Type de signature
                </th>
                
                <th
                  class="px-6 py-3 text-start text-xs font-medium text-gray-100 uppercase"
                >
                  État
                </th>
                <th
                  class="px-6 py-3 text-start text-xs font-medium text-gray-100 uppercase"
                >
                  Attestation de signature
                </th>
              </tr>
            </thead>
            <tbody class="divide-y divide-gray-200">
              <tr v-for="(demande, index) in paginatedDemandes" :key="index">
                <td
                  class="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-800"
                >
                  {{ demande.date }}
                </td>
                <td class="px-6 py-4 whitespace-nowrap text-sm font-medium">
                  <button @click="viewDocument(demande.id)">
                    <img
                      src="https://i.imgur.com/7JDTSYR.png"
                      class="h-16"
                      alt=""
                    />
                  </button>
                </td>
                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-800">
                  {{ demande.pdfname }}
                </td>
                
                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-800">
                  <div v-for="(signataire, i) in demande.signataires" :key="i">
                    {{ signataire.fullName }}
                  </div>
                </td>
                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-800">
                  <div v-for="(signataire, i) in demande.signataires" :key="i">
                    {{ signataire.email }}
                  </div>
                </td>
                <td class="px-6 py-4 whitespace-nowrap text-sm font-medium">
                  {{ demande.typeSignature }}
                </td>
               
                <td class="px-6 py-4 whitespace-nowrap text-sm font-medium">
                  <span
                    :class="{
                      'text-green-500': demande.etat === 'Signé',
                      'text-red-500': demande.etat === 'Rejeté',
                      'text-gray-800': demande.etat === 'En attente ',
                    }"
                  >
                    {{ demande.etat }}
                  </span>
                </td>
                <td class="px-6 py-4 whitespace-nowrap text-sm font-medium">
                  
                  <button
                    v-if="demande.etat === 'Signé'"
                    @click="openmadal(demande.id)"
                    class="flex items-center justify-center text-white"
                  >
                    <img
                      src="https://i.imgur.com/Au14w7u.png"
                      class="h-16"
                      alt=""
                    />
                  </button>
                  <button
                    v-else-if="demande.etat === 'Rejeté'"
                    @click="CommentModal = true"
                    class="flex items-center justify-center text-white"
                  >
                    <img
                      src="https://i.imgur.com/elz5I05.png"
                      class="h-16"
                      alt=""
                    />
                  </button>
                  <span v-else class="text-gray-500">Indisponible</span>
                </td>
              </tr>
            </tbody>
          </table>
          <div
            v-if="openModal"
            class="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50"
          >
            <div
              class="bg-white rounded-xl shadow-lg w-full max-w-lg m-4"
              role="dialog"
              aria-modal="true"
              aria-labelledby="modal-title"
            >
              <div
                class="flex justify-between items-center p-4 border-b border-gray-200"
              >
                <h3 id="modal-title" class="font-bold text-gray-800">
                  Document Signé
                </h3>
               
              </div>

              <div class="p-4">
                <p class="text-gray-800">
                  Ce document a été  signé électroniquement. Veuillez cliquer ici pour  télécharger une copie.
                </p>
              </div>

              <div
                class="flex justify-end items-center gap-x-2 p-4 border-t border-gray-200"
              >
                <button
                  @click="openModal = false"
                  class="py-2 px-3 rounded-lg text-sm font-medium bg-white border border-gray-200 text-gray-800 hover:bg-gray-50"
                >
                  Close
                </button>
                <button
                  class="py-2 px-3 rounded-lg text-sm font-medium bg-blue-600 text-white hover:bg-blue-700"
                >
                  Télecharger
                </button>
              </div>
            </div>
          </div>
          <div
            v-if="CommentModal"
            class="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50"
          >
            <div
              class="bg-white rounded-xl shadow-lg w-full max-w-lg m-4"
              role="dialog"
              aria-modal="true"
              aria-labelledby="modal-title"
            >
              <div
                class="flex justify-between items-center p-4 border-b border-gray-200"
              >
                <h3 id="modal-title" class="font-bold text-gray-800">
                  Document Rejeté
                </h3>
               
              </div>

              <div class="p-4">
                <h1 class="text-gray-800">
                  
                  <Span class=" text-lg text-black font-bold">Commentaire de Hadhri Ramez:</Span> Le document contient des informations incorrectes concernant la date de l'accord. </h1>
              </div>

              <div
                class="flex justify-end items-center gap-x-2 p-4 border-t border-gray-200"
              >
                <button
                  @click="CommentModal = false"
                  class="py-2 px-3 rounded-lg text-sm font-medium bg-white border border-gray-200 text-gray-800 hover:bg-gray-50"
                >
                  Close
                </button>
               
              </div>
            </div>
          </div>
          <div v-if="filteredDemandes.length === 0" class="text-center py-4">
            Aucune demande ne correspond aux critères de recherche.
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  data() {
    return {
      demandes: [
        {
          date: "2025-03-01",
          pdfname: "Contrat-101.pdf",
          typeSignature: "Signature Simple",
          etat: "Signé",
          signataires: [
            { fullName: "Hadhri Ramez", email: "hadhriramez@ieee.org" },
          ],
          id: "1",
        },
        {
          date: "2025-03-02",
          pdfname: "Contrat-102.pdf",
          typeSignature: "Signature Digigo",
          etat: "En attente",
          signataires: [
            { fullName: "Jasser Hadhri", email: "Jasserhadhri@gmail.com" },
          ],
          id: "2",
        },
        {
          date: "2025-03-03",
          pdfname: "Contrat-103.pdf",
          typeSignature: "Signature Simple",
          etat: "Rejeté",
          signataires: [
            { fullName: "Hadhri Ramez", email: "hadhriramez@ieee.org" },
            { fullName: "Jasser Hadhri", email: "Jasserhadhri@gmail.com" },
          ],
          id: "3",
        },
        {
          date: "2025-03-04",
          pdfname: "Contrat-104.pdf",
          typeSignature: "Signature Digigo",
          etat: "Signé",
          signataires: [
            { fullName: "Jasser Hadhri", email: "Jasserhadhri@gmail.com" },
          ],
          id: "4",
        },
        {
          date: "2025-03-05",
          pdfname: "Contrat-105.pdf",
          typeSignature: "Signature Simple",
          etat: "En attente",
          signataires: [
            { fullName: "Hadhri Ramez", email: "hadhriramez@ieee.org" },
          ],
          id: "5",
        },
        {
          date: "2025-03-06",
          pdfname: "Contrat-106.pdf",
          typeSignature: "Signature Simple",
          etat: "Signé",
          signataires: [
            { fullName: "Hadhri Ramez", email: "hadhriramez@ieee.org" },
            { fullName: "Jasser Hadhri", email: "Jasserhadhri@gmail.com" },
          ],
          id: "6",
        },
        {
          date: "2025-03-07",
          pdfname: "Contrat-107.pdf",
          typeSignature: "Signature Digigo",
          etat: "Rejeté",
          signataires: [
            { fullName: "Jasser Hadhri", email: "Jasserhadhri@gmail.com" },
          ],
          id: "7",
        },
        {
          date: "2025-03-08",
          pdfname: "Contrat-108.pdf",
          typeSignature: "Signature Simple",
          etat: "Rejeté",
          signataires: [
            { fullName: "Hadhri Ramez", email: "hadhriramez@ieee.org" },
          ],
          id: "8",
        },
        {
          date: "2025-03-09",
          pdfname: "Contrat-109.pdf",
          typeSignature: "Signature Digigo",
          etat: "Signé",
          signataires: [
            { fullName: "Hadhri Ramez", email: "hadhriramez@ieee.org" },
            { fullName: "Jasser Hadhri", email: "Jasserhadhri@gmail.com" },
          ],
          id: "9",
        },
        {
          date: "2025-03-10",
          pdfname: "Contrat-110.pdf",
          typeSignature: "Signature Simple",
          etat: "En attente",
          signataires: [
            { fullName: "Jasser Hadhri", email: "Jasserhadhri@gmail.com" },
          ],
          id: "10",
        },
      ],
      CommentModal:false,
      openModal: false,
      currentPage: 1,
      itemsParPage: 5,
      fromDate: null,
      toDate: null,
      selectedStatus: "Etat",
    };
  },
  computed: {
    filteredDemandes() {
      const filtered = this.demandes.filter((demande) => {
        const dateCondition =
          (!this.fromDate || demande.date >= this.fromDate) &&
          (!this.toDate || demande.date <= this.toDate);

        const statusCondition =
          this.selectedStatus === "Etat" ||
          demande.etat === this.selectedStatus;

        return dateCondition && statusCondition;
      });
      return filtered.sort(this.sortByDate);
    },
    paginatedDemandes() {
      const startIndex = (this.currentPage - 1) * this.itemsParPage;
      const endIndex = startIndex + this.itemsParPage;
      return this.filteredDemandes.slice(startIndex, endIndex);
    },
    totalPages() {
      return Math.ceil(this.filteredDemandes.length / this.itemsParPage);
    },
  },
  methods: {
    openmadal(id){
      this.openModal=true;
      console.log("this id "+id);
    },
    viewDocument(id) {
      this.$router.push({ path: `/document/${id}` });
    },

    goToPreviousPage() {
      if (this.currentPage > 1) {
        this.currentPage--;
      }
    },
    goToNextPage() {
      if (this.currentPage < this.totalPages) {
        this.currentPage++;
      }
    },
    onFromDateChange(date) {
      this.fromDate = date;
      this.currentPage = 1;
    },
    onToDateChange(date) {
      this.toDate = date;
      this.currentPage = 1;
    },
    onStatusChange(status) {
      this.selectedStatus = status;
      this.currentPage = 1;
    },
    sortByDate(a, b) {
      return new Date(b.date) - new Date(a.date);
    },
  },
};
</script>
