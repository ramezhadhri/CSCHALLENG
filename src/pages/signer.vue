<template>
  <div class="flex flex-col justify-center w-full">
    <div class="block">
      <div class="mx-4">
        <h1 class="text-center text-2xl font-extrabold">Liste des documents à signer</h1>
      </div>

      <div class="mx-4 my-4 flex flex-col justify-center items-center">
        <div class="flex justify-between w-3/4">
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
                  <option selected value="Tous">Tous</option>
                  <option value="Signé">Signé</option>
                  <option value="Rejeté">Rejeté</option>
                  <option value="Non traité">Non traité</option>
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
          <table class="w-full divide-y divide-gray-200">
            <thead class="bg-[#3498DB]">
              <tr>
                <th
                  class="px-6 py-4 text-start text-xs font-medium text-gray-100 uppercase"
                >
                  Date
                </th>
                <th
                  class="px-6 py-3 text-start text-xs font-medium text-gray-100 uppercase"
                >
                  Temps
                </th>
                <th
                  class="px-6 py-3 text-start text-xs font-medium text-gray-100 uppercase"
                >
                  Nom de Document
                </th>
                <th
                  class="px-6 py-3 text-start text-xs font-medium text-gray-100 uppercase"
                >
                  Demandeur de signature
                </th>
                <th
                  class="px-6 py-3 text-start text-xs font-medium text-gray-100 uppercase"
                >
                  Email Demandeur
                </th>
                <th
                  class="px-6 py-3 text-start text-xs font-medium text-gray-100 uppercase"
                >
                  ETAT
                </th>
                <th
                  class="px-6 py-3 text-start text-xs font-medium text-gray-100 uppercase"
                >
                  Voir Document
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
                <td
                  class="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-800"
                >
                  {{ demande.time }}
                </td>
                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-800">
                  {{ demande.document }}
                </td>
                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-800">
                  {{ demande.name }}
                </td>
                <td class="px-6 py-4 whitespace-nowrap text-sm font-medium">
                  {{ demande.email }}
                </td>
                <td
                  class="px-6 py-4 whitespace-nowrap text-sm font-medium"
                  :class="{
                    'text-green-500': demande.etat === 'Signé',
                    'text-red-500': demande.etat === 'Rejeté',
                    'text-gray-800': demande.etat === 'Non traité', 
                  }"
                >
                  {{ demande.etat }}
                </td>
                <td class="px-6 py-4 whitespace-nowrap text-sm font-medium">
                  <button @click="viewDocument(demande.id, demande.etat)">
                    <img v-if="demande.etat ==='Non traité' " src="https://i.imgur.com/IqM00OL.png"  class="h-16" alt="">
                    <img v-else-if="demande.etat ==='Signé' " src="https://i.imgur.com/Au14w7u.png"  class="h-16" alt="">
                    <img v-else  src="https://i.imgur.com/elz5I05.png"  class="h-16" alt="">
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
          <div v-if="filteredDemandes.length === 0" class="text-center py-4">
            Aucun document ne correspond aux critères de recherche.
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "Signer",
  data() {
    return {
      demandes: [
        {
          date: "2025-03-01",
          time: "08:30",
          document: "contrat-101.pdf",
          name: "Hadhri Ramez",
          email: "hadhriramez0@gmail.com",
          id: "1",
          etat: "Signé",
        },
        {
          date: "2025-03-12",
          time: "10:15",
          document: "contrat-102.pdf",
          name: "Jasser Hadhri",
          email: "Jasserhadhri@gmail.com",
          id: "2",
          etat: "Rejeté",
        },
        {
          date: "2025-03-03",
          time: "14:20",
          document: "contrat-103.pdf",
          name: "Hadhri Ramez",
          email: "hadhriramez0@gmail.com",
          id: "3",
          etat: "Non traité",
        },
        {
          date: "2025-03-15",
          time: "16:45",
          document: "contrat-104.pdf",
          name: "Jasser Hadhri",
          email: "Jasserhadhri@gmail.com",
          id: "4",
          etat: "Signé",
        },
        {
          date: "2025-03-05",
          time: "09:00",
          document: "contrat-105.pdf",
          name: "Hadhri Ramez",
          email: "hadhriramez0@gmail.com",
          id: "5",
          etat: "Rejeté",
        },
        {
          date: "2025-03-17",
          time: "11:30",
          document: "contrat-106.pdf",
          name: "Jasser Hadhri",
          email: "Jasserhadhri@gmail.com",
          id: "6",
          etat: "Non traité",
        },
        {
          date: "2025-03-07",
          time: "13:10",
          document: "contrat-107.pdf",
          name: "Hadhri Ramez",
          email: "hadhriramez0@gmail.com",
          id: "7",
          etat: "Signé",
        },
        {
          date: "2025-03-19",
          time: "18:25",
          document: "contrat-108.pdf",
          name: "Jasser Hadhri",
          email: "Jasserhadhri@gmail.com",
          id: "8",
          etat: "Rejeté",
        },
        {
          date: "2025-03-09",
          time: "20:50",
          document: "contrat-109.pdf",
          name: "Hadhri Ramez",
          email: "hadhriramez0@gmail.com",
          id: "9",
          etat: "Non traité",
        },
        {
          date: "2025-03-20",
          time: "22:10",
          document: "contrat-110.pdf",
          name: "Jasser Hadhri",
          email: "Jasserhadhri@gmail.com",
          id: "10",
          etat: "Signé",
        },
      ],

      currentPage: 1,
      itemsPerPage: 5,
      fromDate: null,
      toDate: null,
      selectedStatus: "Tous",
    };
  },
  computed: {
    filteredDemandes() {
      let filtered = this.demandes.filter((demande) => {
        const dateCondition =
          (!this.fromDate || demande.date >= this.fromDate) &&
          (!this.toDate || demande.date <= this.toDate);
        const statusCondition =
          this.selectedStatus === "Tous" ||
          demande.etat === this.selectedStatus;
        return dateCondition && statusCondition;
      });

      filtered.sort((a, b) => {
        if (a.etat === "Non traité" && b.etat !== "Non traité") {
          return -1;
        } else if (a.etat !== "Non traité" && b.etat === "Non traité") {
          return 1;
        } else {
          return new Date(b.date) - new Date(a.date);
        }
      });

      return filtered;
    },
    paginatedDemandes() {
      const startIndex = (this.currentPage - 1) * this.itemsPerPage;
      const endIndex = startIndex + this.itemsPerPage;
      return this.filteredDemandes.slice(startIndex, endIndex);
    },
    totalPages() {
      return Math.ceil(this.filteredDemandes.length / this.itemsPerPage);
    },
  },
  methods: {
    viewDocument(id, etat) {
      if (etat === 'Non traité') {
        this.$router.push({ path: `/view-document/${id}` });
      } else {
        this.$router.push({ path: `/doctraité/${id}` });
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

    onStatusChange(status) {
      this.selectedStatus = status;
      this.currentPage = 1;
    },
  },
};
</script>
