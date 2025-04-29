<template>
  <div class="">
    <!-- <h1 class="text-center text-5xl font-bold my-8">Demandez une signature</h1> -->
    <div class="">
      <div v-if="currentStep === 0">
        <div class="flex flex-col justify-center">
          <div class="w-full my-8">
            <ul class="relative flex flex-col md:flex-row gap-2 my-4 mx-8">
              <li
                class="md:shrink md:basis-0 flex-1 group flex gap-x-2 md:block"
              >
                <div
                  class="min-w-7 min-h-7 flex flex-col items-center md:w-full md:inline-flex md:flex-wrap md:flex-row text-xs align-middle"
                >
                  <span
                    class="size-7 flex justify-center items-center shrink-0 bg-[#2563eb] font-medium text-gray-100 rounded-full"
                  >
                    1
                  </span>
                  <div
                    class="mt-2 w-px h-full md:mt-0 md:ms-2 md:w-full md:h-px md:flex-1 bg-gray-200 group-last:hidden"
                  ></div>
                </div>
                <div class="grow md:grow-0 md:mt-3 pb-5">
                  <span class="block text-sm font-medium text-gray-800">
                    Chargez des documents
                  </span>
                  <p class="text-sm text-gray-500">
                    Chargez vos documents PDF à faire signer
                  </p>
                </div>
              </li>

              <li
                class="md:shrink md:basis-0 flex-1 group flex gap-x-2 md:block"
              >
                <div
                  class="min-w-7 min-h-7 flex flex-col items-center md:w-full md:inline-flex md:flex-wrap md:flex-row text-xs align-middle"
                >
                  <span
                    class="size-7 flex justify-center items-center shrink-0 bg-gray-100 font-medium text-gray-800 rounded-full"
                  >
                    2
                  </span>
                  <div
                    class="mt-2 w-px h-full md:mt-0 md:ms-2 md:w-full md:h-px md:flex-1 bg-gray-200 group-last:hidden"
                  ></div>
                </div>
                <div class="grow md:grow-0 md:mt-3 pb-5">
                  <span class="block text-sm font-medium text-gray-800">
                    Saisissez les signataires.
                  </span>
                  <p class="text-sm text-gray-500">
                    Saisissez les signataires qui vont signer votre document.
                  </p>
                </div>
              </li>

              <li
                class="md:shrink md:basis-0 flex-1 group flex gap-x-2 md:block"
              >
                <div
                  class="min-w-7 min-h-7 flex flex-col items-center md:w-full md:inline-flex md:flex-wrap md:flex-row text-xs align-middle"
                >
                  <span
                    class="size-7 flex justify-center items-center shrink-0 bg-gray-100 font-medium text-gray-800 rounded-full"
                  >
                    3
                  </span>
                  <div
                    class="mt-2 w-px h-full md:mt-0 md:ms-2 md:w-full md:h-px md:flex-1 bg-gray-200 group-last:hidden"
                  ></div>
                </div>
                <div class="grow md:grow-0 md:mt-3 pb-5">
                  <span class="block text-sm font-medium text-gray-800">
                    Positionnez les signatures
                  </span>
                  <p class="text-sm text-gray-500">
                    Positionnez les signatures à l’endroit souhaité .
                  </p>
                </div>
              </li>
              <li
                class="md:shrink md:basis-0 flex-1 group flex gap-x-2 md:block"
              >
                <div
                  class="min-w-7 min-h-7 flex flex-col items-center md:w-full md:inline-flex md:flex-wrap md:flex-row text-xs align-middle"
                >
                  <span
                    class="size-7 flex justify-center items-center shrink-0 bg-gray-100 font-medium text-gray-800 rounded-full"
                  >
                    4
                  </span>
                  <div
                    class="mt-2 w-px h-full md:mt-0 md:ms-2 md:w-full md:h-px md:flex-1 bg-gray-200 group-last:hidden"
                  ></div>
                </div>
                <div class="grow md:grow-0 md:mt-3 pb-5">
                  <span class="block text-sm font-medium text-gray-800">
                    Demandez une signature
                  </span>
                  <p class="text-sm text-gray-500">
                    Envoyez votre demande de signature
                  </p>
                </div>
              </li>
            </ul>
          </div>
          <div class="block">
            <div class="mx-8">
              <h1 class="text-start text-2xl font-bold">
                Chargez vos documents PDF :
              </h1>
            </div>
            <div class="mx-8 my-4 flex items-center">
              <div><h1 class="mx-2">Document PDF :</h1></div>
              <div class="mx-2 overflow-hidden rounded-xl">
                <input
                  type="file"
                  accept="application/pdf"
                  @change="handlepdf"
                  multiple
                  class="block w-full text-sm text-gray-500 file:me-4 file:rounded-xl file:py-2 file:border-1 file:text-sm file:font-semibold file:bg-blue-600 file:text-white hover:file:bg-blue-700 file:disabled:opacity-50 file:disabled:pointer-events-none"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
      <div v-if="currentStep === 1">
        <div class="flex flex-col justify-center">
          <div class="w-full my-8">
            <ul class="relative flex flex-col md:flex-row gap-2 my-4 mx-8">
              <li
                class="md:shrink md:basis-0 flex-1 group flex gap-x-2 md:block"
              >
                <div
                  class="min-w-7 min-h-7 flex flex-col items-center md:w-full md:inline-flex md:flex-wrap md:flex-row text-xs align-middle"
                >
                  <span
                    class="size-7 flex justify-center items-center shrink-0 bg-[#2563eb] font-medium text-gray-100 rounded-full"
                  >
                    1
                  </span>
                  <div
                    class="mt-2 w-px h-full md:mt-0 md:ms-2 md:w-full md:h-px md:flex-1 bg-gray-200 group-last:hidden"
                  ></div>
                </div>
                <div class="grow md:grow-0 md:mt-3 pb-5">
                  <span class="block text-sm font-medium text-gray-800">
                    Chargez des documents
                  </span>
                  <p class="text-sm text-gray-500">
                    Chargez vos documents PDF à faire signer
                  </p>
                </div>
              </li>

              <li
                class="md:shrink md:basis-0 flex-1 group flex gap-x-2 md:block"
              >
                <div
                  class="min-w-7 min-h-7 flex flex-col items-center md:w-full md:inline-flex md:flex-wrap md:flex-row text-xs align-middle"
                >
                  <span
                    class="size-7 flex justify-center items-center shrink-0 bg-[#2563eb] font-medium text-gray-100 rounded-full"
                  >
                    2
                  </span>
                  <div
                    class="mt-2 w-px h-full md:mt-0 md:ms-2 md:w-full md:h-px md:flex-1 bg-gray-200 group-last:hidden"
                  ></div>
                </div>
                <div class="grow md:grow-0 md:mt-3 pb-5">
                  <span class="block text-sm font-medium text-gray-800">
                    Saisissez les signataires.
                  </span>
                  <p class="text-sm text-gray-500">
                    Saisissez les signataires qui vont signer votre document.
                  </p>
                </div>
              </li>

              <li
                class="md:shrink md:basis-0 flex-1 group flex gap-x-2 md:block"
              >
                <div
                  class="min-w-7 min-h-7 flex flex-col items-center md:w-full md:inline-flex md:flex-wrap md:flex-row text-xs align-middle"
                >
                  <span
                    class="size-7 flex justify-center items-center shrink-0 bg-gray-100 font-medium text-gray-800 rounded-full"
                  >
                    3
                  </span>
                  <div
                    class="mt-2 w-px h-full md:mt-0 md:ms-2 md:w-full md:h-px md:flex-1 bg-gray-200 group-last:hidden"
                  ></div>
                </div>
                <div class="grow md:grow-0 md:mt-3 pb-5">
                  <span class="block text-sm font-medium text-gray-800">
                    Positionnez les signatures
                  </span>
                  <p class="text-sm text-gray-500">
                    Positionnez les signatures à l’endroit souhaité .
                  </p>
                </div>
              </li>
              <li
                class="md:shrink md:basis-0 flex-1 group flex gap-x-2 md:block"
              >
                <div
                  class="min-w-7 min-h-7 flex flex-col items-center md:w-full md:inline-flex md:flex-wrap md:flex-row text-xs align-middle"
                >
                  <span
                    class="size-7 flex justify-center items-center shrink-0 bg-gray-100 font-medium text-gray-800 rounded-full"
                  >
                    4
                  </span>
                  <div
                    class="mt-2 w-px h-full md:mt-0 md:ms-2 md:w-full md:h-px md:flex-1 bg-gray-200 group-last:hidden"
                  ></div>
                </div>
                <div class="grow md:grow-0 md:mt-3 pb-5">
                  <span class="block text-sm font-medium text-gray-800">
                    Demandez une signature
                  </span>
                  <p class="text-sm text-gray-500">
                    Envoyez votre demande de signature
                  </p>
                </div>
              </li>
            </ul>
          </div>
          <div class="block">
            <div class="mx-8">
              <h1 class="text-center text-2xl font-bold my-4">
                Saisissez les signataires
              </h1>
              <p class="text-center text-lg font-meduim my-4 text-gray-500">
                Attention saisissez les signataires par ordre de signature.
              </p>
            </div>
            <div class="mb-8 mx-4">
              <div class="border rounded-lg overflow-hidden">
                <table class="min-w-full divide-y divide-gray-200">
                  <thead class="bg-[#3498DB]">
                    <tr>
                      <th
                        class="px-6 py-3 text-start text-xs font-medium text-gray-100 uppercase"
                      >
                        Prénom
                      </th>
                      <th
                        class="px-6 py-3 text-start text-xs font-medium text-gray-100 uppercase"
                      >
                        Nom
                      </th>
                      <th
                        class="px-6 py-3 text-start text-xs font-medium text-gray-100 uppercase"
                      >
                        Email
                      </th>
                      <th
                        class="px-6 py-3 text-start text-xs font-medium text-gray-100 uppercase"
                      >
                        Mobile
                      </th>
                      <th
                        class="px-6 py-3 text-end text-xs font-medium text-gray-100 uppercase"
                      ></th>
                    </tr>
                  </thead>
                  <tbody class="divide-y divide-gray-200">
                    <tr v-for="(row, index) in signataires" :key="index">
                      <td class="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-800">
    <input
      v-model="row.prenom"
      
      type="text"
      class="py-3 px-4 block w-full border border-gray-500 rounded-lg text-sm focus:border-blue-500 focus:ring-blue-500"
      placeholder="Prénom Signataire"
    />
   
  </td>

                      <td
                        class="px-6 py-4 whitespace-nowrap text-sm text-gray-800"
                      >
                        <input
                          v-model="row.nom"
                          type="text"
                          class="py-3 px-4 block w-full border border-gray-500 rounded-lg text-sm focus:border-blue-500 focus:ring-blue-500"
                          placeholder="Nom Signataire"
                        />
                      </td>
                      <td
                        class="px-6 py-4 whitespace-nowrap text-sm text-gray-800"
                      >
                        <input
                          v-model="row.email"
                          type="email"
                          class="py-3 px-4 block w-full border border-gray-500 rounded-lg text-sm focus:border-blue-500 focus:ring-blue-500"
                          placeholder="Email Signataire"
                        />
                      </td>
                      <td
                        class="px-6 py-4 whitespace-nowrap text-sm font-medium"
                      >
                        <div
                          class="max-w-sm flex items-center border border-gray-500 rounded-lg focus-within:border-blue-500"
                        >
                          <label class="mx-2">
                            <img
                              width="40"
                              height="40"
                              src="https://img.icons8.com/color/48/tunisia.png"
                              alt="tunisia"
                            />
                          </label>
                          <input
                            v-model="row.mobile"
                            type="tel"
                            class="py-3 px-4 block w-full text-sm focus:border-blue-500 rounded-lg focus:ring-blue-500"
                            placeholder="Téléphone Signataire"
                            pattern="[0-9]{8}"
                          />
                        </div>
                      </td>
                      <td
                        class="px-6 py-4 whitespace-nowrap text-end text-sm font-medium"
                      >
                        <button
                          @click="removeRow(index)"
                          class="text-red-600 hover:text-red-800 font-semibold"
                        >
                          Supprimer
                        </button>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <p class="mt-3 text-end">
                <button
                  @click="addRow"
                  class="py-1.5 px-2 inline-flex items-center gap-x-1 text-xs font-medium rounded-full border border-dashed border-gray-200 bg-white text-gray-800 hover:bg-gray-50 focus:outline-none focus:bg-gray-50"
                 
                >
                  <svg
                    class="shrink-0 size-3.5"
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
                  Ajouter Signataire
                </button>
              </p>
            </div>
          </div>
        </div>
      </div>
      <div v-if="currentStep === 2">
        <div class="flex flex-col justify-center">
          <div class="w-full my-8">
            <ul class="relative flex flex-col md:flex-row gap-2 my-4 mx-8">
              <!-- Item -->
              <li
                class="md:shrink md:basis-0 flex-1 group flex gap-x-2 md:block"
              >
                <div
                  class="min-w-7 min-h-7 flex flex-col items-center md:w-full md:inline-flex md:flex-wrap md:flex-row text-xs align-middle"
                >
                  <span
                    class="size-7 flex justify-center items-center shrink-0 bg-[#2563eb] font-medium text-gray-100 rounded-full"
                  >
                    1
                  </span>
                  <div
                    class="mt-2 w-px h-full md:mt-0 md:ms-2 md:w-full md:h-px md:flex-1 bg-gray-200 group-last:hidden"
                  ></div>
                </div>
                <div class="grow md:grow-0 md:mt-3 pb-5">
                  <span class="block text-sm font-medium text-gray-800">
                    Chargez des documents
                  </span>
                  <p class="text-sm text-gray-500">
                    Chargez vos documents PDF à faire signer
                  </p>
                </div>
              </li>
              <!-- End Item -->

              <!-- Item -->
              <li
                class="md:shrink md:basis-0 flex-1 group flex gap-x-2 md:block"
              >
                <div
                  class="min-w-7 min-h-7 flex flex-col items-center md:w-full md:inline-flex md:flex-wrap md:flex-row text-xs align-middle"
                >
                  <span
                    class="size-7 flex justify-center items-center shrink-0 bg-[#2563eb] font-medium text-gray-100 rounded-full"
                  >
                    2
                  </span>
                  <div
                    class="mt-2 w-px h-full md:mt-0 md:ms-2 md:w-full md:h-px md:flex-1 bg-gray-200 group-last:hidden"
                  ></div>
                </div>
                <div class="grow md:grow-0 md:mt-3 pb-5">
                  <span class="block text-sm font-medium text-gray-800">
                    Saisissez les signataires.
                  </span>
                  <p class="text-sm text-gray-500">
                    Saisissez les signataires qui vont signer votre document.
                  </p>
                </div>
              </li>
              <!-- End Item -->

              <!-- Item -->
              <li
                class="md:shrink md:basis-0 flex-1 group flex gap-x-2 md:block"
              >
                <div
                  class="min-w-7 min-h-7 flex flex-col items-center md:w-full md:inline-flex md:flex-wrap md:flex-row text-xs align-middle"
                >
                  <span
                    class="size-7 flex justify-center items-center shrink-0 bg-[#2563eb] font-medium text-gray-100 rounded-full"
                  >
                    3
                  </span>
                  <div
                    class="mt-2 w-px h-full md:mt-0 md:ms-2 md:w-full md:h-px md:flex-1 bg-gray-200 group-last:hidden"
                  ></div>
                </div>
                <div class="grow md:grow-0 md:mt-3 pb-5">
                  <span class="block text-sm font-medium text-gray-800">
                    Positionnez les signatures
                  </span>
                  <p class="text-sm text-gray-500">
                    Positionnez les signatures à l’endroit souhaité .
                  </p>
                </div>
              </li>
              <li
                class="md:shrink md:basis-0 flex-1 group flex gap-x-2 md:block"
              >
                <div
                  class="min-w-7 min-h-7 flex flex-col items-center md:w-full md:inline-flex md:flex-wrap md:flex-row text-xs align-middle"
                >
                  <span
                    class="size-7 flex justify-center items-center shrink-0 bg-gray-100 font-medium text-gray-800 rounded-full"
                  >
                    4
                  </span>
                  <div
                    class="mt-2 w-px h-full md:mt-0 md:ms-2 md:w-full md:h-px md:flex-1 bg-gray-200 group-last:hidden"
                  ></div>
                </div>
                <div class="grow md:grow-0 md:mt-3 pb-5">
                  <span class="block text-sm font-medium text-gray-800">
                    Demandez une signature
                  </span>
                  <p class="text-sm text-gray-500">
                    Envoyez votre demande de signature
                  </p>
                </div>
              </li>
              <!-- End Item -->
            </ul>
          </div>
          <div class="block">
            <!-- <div class="my-8">
              <h1 class="text-center text-2xl font-bold">
                Positionnez les signatures
              </h1>
            </div> -->
            <div class="relative w-full flex flex-col">
              <pdfview
                :signataires="signataires"
                :documents="pdfDocuments"
                @signature-positions="handleSignaturePositions"
              />
              <div class="flex items-center justify-end">
                <div
                  class="flex items-center justify-end w-1/3 bg-gray-100 border border-2 rounded-lg"
                >
                  <label for="confirmation" class="mx-2"
                    >Je confirme que les informations sont correctes.</label
                  >
                  <input
                    type="checkbox"
                    id="confirmation"
                    class="mx-4 shrink-0 mt-0.5 border border-black rounded text-blue-600 focus:ring-blue-500 disabled:opacity-50 disabled:pointer-events-none"
                    v-model="confirmation"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div v-if="currentStep === 3">
        <div class="flex flex-col justify-center">
          <div class="w-full my-8">
            <ul class="relative flex flex-col md:flex-row gap-2 my-4 mx-8">
              <!-- Item -->
              <li
                class="md:shrink md:basis-0 flex-1 group flex gap-x-2 md:block"
              >
                <div
                  class="min-w-7 min-h-7 flex flex-col items-center md:w-full md:inline-flex md:flex-wrap md:flex-row text-xs align-middle"
                >
                  <span
                    class="size-7 flex justify-center items-center shrink-0 bg-[#2563eb] font-medium text-gray-100 rounded-full"
                  >
                    1
                  </span>
                  <div
                    class="mt-2 w-px h-full md:mt-0 md:ms-2 md:w-full md:h-px md:flex-1 bg-gray-200 group-last:hidden"
                  ></div>
                </div>
                <div class="grow md:grow-0 md:mt-3 pb-5">
                  <span class="block text-sm font-medium text-gray-800">
                    Chargez des documents
                  </span>
                  <p class="text-sm text-gray-500">
                    Chargez vos documents PDF à faire signer
                  </p>
                </div>
              </li>
              <!-- End Item -->

              <!-- Item -->
              <li
                class="md:shrink md:basis-0 flex-1 group flex gap-x-2 md:block"
              >
                <div
                  class="min-w-7 min-h-7 flex flex-col items-center md:w-full md:inline-flex md:flex-wrap md:flex-row text-xs align-middle"
                >
                  <span
                    class="size-7 flex justify-center items-center shrink-0 bg-[#2563eb] font-medium text-gray-100 rounded-full"
                  >
                    2
                  </span>
                  <div
                    class="mt-2 w-px h-full md:mt-0 md:ms-2 md:w-full md:h-px md:flex-1 bg-gray-200 group-last:hidden"
                  ></div>
                </div>
                <div class="grow md:grow-0 md:mt-3 pb-5">
                  <span class="block text-sm font-medium text-gray-800">
                    Saisissez les signataires.
                  </span>
                  <p class="text-sm text-gray-500">
                    Saisissez les signataires qui vont signer votre document.
                  </p>
                </div>
              </li>
              <!-- End Item -->

              <!-- Item -->
              <li
                class="md:shrink md:basis-0 flex-1 group flex gap-x-2 md:block"
              >
                <div
                  class="min-w-7 min-h-7 flex flex-col items-center md:w-full md:inline-flex md:flex-wrap md:flex-row text-xs align-middle"
                >
                  <span
                    class="size-7 flex justify-center items-center shrink-0 bg-[#2563eb] font-medium text-gray-100 rounded-full"
                  >
                    3
                  </span>
                  <div
                    class="mt-2 w-px h-full md:mt-0 md:ms-2 md:w-full md:h-px md:flex-1 bg-gray-200 group-last:hidden"
                  ></div>
                </div>
                <div class="grow md:grow-0 md:mt-3 pb-5">
                  <span class="block text-sm font-medium text-gray-800">
                    Positionnez les signatures
                  </span>
                  <p class="text-sm text-gray-500">
                    Positionnez les signatures à l’endroit souhaité .
                  </p>
                </div>
              </li>
              <li
                class="md:shrink md:basis-0 flex-1 group flex gap-x-2 md:block"
              >
                <div
                  class="min-w-7 min-h-7 flex flex-col items-center md:w-full md:inline-flex md:flex-wrap md:flex-row text-xs align-middle"
                >
                  <span
                    class="size-7 flex justify-center items-center shrink-0 bg-[#2563eb] font-medium text-gray-100 rounded-full"
                  >
                    4
                  </span>
                  <div
                    class="mt-2 w-px h-full md:mt-0 md:ms-2 md:w-full md:h-px md:flex-1 bg-gray-200 group-last:hidden"
                  ></div>
                </div>
                <div class="grow md:grow-0 md:mt-3 pb-5">
                  <span class="block text-sm font-medium text-gray-800">
                    Demandez une signature
                  </span>
                  <p class="text-sm text-gray-500">
                    Envoyez votre demande de signature
                  </p>
                </div>
              </li>
              <!-- End Item -->
            </ul>
          </div>
          <div class="block">
            <div class="mx-8">
              <h1 class="text-center text-2xl font-bold">
                Demandez une signature
              </h1>
            </div>
            <div class="mx-8 my-4 flex flex-col justify-center items-center">
              <div class="border rounded-lg overflow-hidden">
                <table class="min-w-full divide-y divide-gray-200">
                  <thead class="bg-[#3498DB]">
                    <tr>
                      <th
                        class="px-6 py-3 text-start text-xs font-medium text-gray-100 uppercase"
                      >
                        Document
                      </th>
                      <th
                        class="px-6 py-3 text-start text-xs font-medium text-gray-100 uppercase"
                      >
                        Nom signataire
                      </th>
                      <th
                        class="px-6 py-3 text-start text-xs font-medium text-gray-100 uppercase"
                      >
                        Prenom signataire
                      </th>
                      <th
                        class="px-6 py-3 text-start text-xs font-medium text-gray-100 uppercase"
                      >
                        Email Signataire
                      </th>
                    </tr>
                  </thead>
                  <tbody class="divide-y divide-gray-200">
                    <tr v-for="(row, index) in signataires" :key="index">
                      <td
                        class="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-800"
                      >
                        {{ fileName }}
                      </td>
                      <td
                        class="px-6 py-4 whitespace-nowrap text-sm text-gray-800"
                      >
                        {{ row.nom }}
                      </td>
                      <td
                        class="px-6 py-4 whitespace-nowrap text-sm text-gray-800"
                      >
                        {{ row.prenom }}
                      </td>
                      <td
                        class="px-6 py-4 whitespace-nowrap text-sm font-medium"
                      >
                        {{ row.email }}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <h1 class="font-bold my-2 text-lg">
                choisir le type de signature:
              </h1>
              <select
                v-model="signaturetype"
                class="py-3 px-4 pe-9 block w-1/2 mx-auto bg-gray-100 border-transparent rounded-lg text-sm focus:border-blue-500 focus:ring-blue-500 disabled:opacity-50 disabled:pointer-events-none"
              >
                <option value="" disabled selected>
                  Choisir le type de signature
                </option>
                <option value="Simple">Signature Simple</option>
                <option value="Digigo">Signature DigiGo</option>
              </select>
              <button
                @click="goToSuiviDocument"
                :disabled="!signaturetype"
                class="py-3 px-4 my-8 inline-flex items-center gap-x-2 text-sm font-medium rounded-lg border border-transparent bg-[#2563eb] text-white hover:bg-blue-700 focus:outline-none focus:bg-blue-700 disabled:opacity-50 disabled:pointer-events-none"
              >
                envoyer
              </button>
              <pre>{{ signatures }}</pre>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="flex justify-between mx-8 my-4">
      <button
        class="py-3 px-4 inline-flex items-center gap-x-2 text-sm font-medium rounded-lg border border-gray-200 bg-white text-gray-800 shadow-sm hover:bg-gray-50 focus:outline-none focus:bg-gray-50 disabled:opacity-50 disabled:pointer-events-none"
        @click="prevStep"
        :disabled="isprevStepDisabled"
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
          <path d="M19 12H5"></path>
          <path d="m12 19-7-7 7-7"></path>
        </svg>
        Etape Précédente
      </button>
      <button
        class="py-3 px-4 inline-flex items-center gap-x-2 text-sm font-medium rounded-lg border border-transparent bg-[#2563eb] text-white hover:bg-blue-700 focus:outline-none focus:bg-blue-700 disabled:opacity-50 disabled:pointer-events-none"
        @click="nextStep"
        :disabled="isNextStepDisabled"
      >
        Etape Suivante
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
          <path d="m12 5 7 7-7 7"></path>
        </svg>
      </button>
    </div>
  </div>
</template>

<script>
import pdfview from "../components/pdfview.vue";
import * as pdfjsLib from "pdfjs-dist/legacy/build/pdf";
import pdfWorker from "pdfjs-dist/legacy/build/pdf.worker?url";
import Pdfview from "../components/pdfview.vue";
pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorker;
import { useRouter } from "vue-router";


import logoImage from "../assets/Capture_d_écran_2025-04-02_000256-removebg-preview.png";

import { PDFDocument, rgb, scale, StandardFonts } from "pdf-lib";
import { saveAs } from "file-saver";
import instance from "../util/axios.js";

export default {
  name: "DemandeSignature",
  components: {
    pdfview,
  },
  data() {
    return {
      pdfDocuments: [], 
      transactionId: '',
      currentStep: 0,
      signaturetype: "",
      fileName: "",
      base64pdf: "",
      signataires: [{ prenom: "", nom: "", email: "", mobile: "" }],
      
      signatures: [],
      confirmation: false,
      positions: [{ pageNumber: 0, x: 57.59, y: 291.37 }],
      
    };
  },
  computed: {
    
    isprevStepDisabled() {
      if (this.currentStep === 0) {
        return true;
      } else if (this.currentStep === 3) {
        return true;
      } else {
        return false;
      }
    },
    isNextStepDisabled() {
      if (this.currentStep === 0) {
        return false;
      } else if (this.currentStep === 1) {
        return !this.isSignatairesValid;
      } else if (this.currentStep === 2) {
        return this.signatures.length === 0 || !this.confirmation;
      } else if (this.currentStep === 3) {
        return true;
      } else {
        return false;
      }
    },
    isSignatairesValid() {
      return this.signataires.every(
        (signataire) => signataire.prenom && signataire.nom && signataire.email
      );
    },
  },

  methods: {
  
    async addImageToPdf() {
      try {
        console.log("add image here" + this.base64pdf);
        const pdfBlob = await fetch(
          `data:application/pdf;base64,${this.base64pdf}`
        ).then((res) => res.blob());
        console.log("pdfblob ramez" + pdfBlob.arrayBuffer());
        const pdfBytes = new Uint8Array(await pdfBlob.arrayBuffer());
        //.log("pdfbytes Ramez"+pdfBytes);
        //const pdfbin = atob(this.pdfBase64);
        //const pdfBytes = new Uint8Array(pdfbin.length);
        const pdfDoc = await PDFDocument.load(pdfBytes); //pdf document utilise seulement un tableau d'octets

        console.log("PDF chargé avec succès.");

        const imageBlob = await fetch(
          `data:image/png;base64,${this.imageBase64}`
        ).then((res) => res.blob());
        const imageBytes = new Uint8Array(await imageBlob.arrayBuffer());
        const img = await pdfDoc.embedPng(imageBytes);
        const imageByttes = await fetch(logoImage).then((res) =>
          res.arrayBuffer()
        );
        const image = await pdfDoc.embedPng(imageByttes);

        const font = await pdfDoc.embedFont(StandardFonts.Helvetica);

        const pages = pdfDoc.getPages();

        for (const signer of this.signatures) {
          for (const pos of signer.positions) {
            const page = pages[pos.pageNumber - 1];
            const { width, height } = page.getSize();

            const imgWidth = width / 8;
            const imgHeight = height / 10;

            const positionX = pos.x - 20 + (imgWidth + 100) / 2;
            const positionY = pos.y;
            page.drawImage(image, {
              x: pos.x / 0.75,
              y: pos.y / 0.75,
              width: imgWidth + 20,
              height: imgHeight,
            });
            page.drawImage(img, {
              x: positionX / 0.75,
              y: positionY / 0.75,
              width: imgWidth,
              height: imgHeight,
            });
            this.date = new Date();
            const day = this.date.getDate();
            const mounth = this.date.getMonth() + 1;
            const year = this.date.getFullYear();

            page.drawText(` Ramez Hadhri le ${day}-${mounth}-${year}  `, {
              x: pos.x / 0.75,
              y: (pos.y + imgHeight - 20) / 0.75,
              size: 12,
              font,
              color: rgb(0, 0, 0),
            });

            console.log("Image et texte ajoutés avec succès.");
          }
        }

        const modifiedPdfBytes = await pdfDoc.save();
        const blob = new Blob([modifiedPdfBytes], { type: "application/pdf" });
        saveAs(blob, `${this.fileName}-signé.pdf`);
        console.log("PDF téléchargé avec succès.");
      } catch (error) {
        console.error("Erreur lors de la modification du PDF :", error.message);
      }
    },
   async goToSuiviDocument() {
    const sigConf = [];

// Parcourir chaque document
for (const [docId, signers] of Object.entries(this.signatures)) {
  for (const signer of signers) {
    // Vérifier si ce signataire existe déjà dans sigConf
    let existingSigner = sigConf.find(s => s.signer.email === signer.email);

    if (!existingSigner) {
      // Créer un nouveau signer
      existingSigner = {
        signer: {
          firstName: signer.prenom,
          lastName: signer.nom,
          email: signer.email,
          phoneNumber: "", // Remplir si besoin
        },
        sigType: this.signaturetype,
        sigMode: "ByEmail",
        docsConfigs: [],
        receiveDocument: true,
        redirectionUrl: {
          succesUrl: "string",
          failedUrl: "string"
        }
      };
      sigConf.push(existingSigner);
    }

    
    existingSigner.docsConfigs.push({
      page: signer.page,
      xAxis: signer.pdfX,
      yAxis: signer.pdfY,
      neoDocId: docId
    });
  }
}



await instance.post(`/api/Transaction/${this.transactionId}/lunch`, {
  sigConf,
  observers: [
    {
      firstName: "",
      lastName: "",
      email: "",
      phoneNumber: ""
    }
  ],
  lang: "string",
  parallelSignatures: true,
  message: "string",
  callbackUrl: "string"
})
.then(response => {
  console.log("✅ Success:", response.data,sigConf);

})
.catch(error => {
  console.error("❌ Error:", error.response ? error.response.data : error.message);
});


        
    },
    handleSignaturePositions(positions) {
      this.signatures = positions;
      console.log("Received Signature Positions:", positions);
    },
    async handlepdf(event) {
  const files = event.target.files;

  if (!files.length) {
    console.error("No files selected.");
    return;
  }

  const pdfPromises = [];

  for (const file of files) {
    if (file.type === "application/pdf") {
      const reader = new FileReader();

      const promise = new Promise((resolve, reject) => {
        reader.onload = (e) => {
          const base64pdf = e.target.result.split(",")[1];

          resolve({
            fileName: file.name,
            fileExtension: "pdf",
            fileBase64: base64pdf,
            withQRSecure: false,
            qrPositionX: 0,
            qrPositionY: 0,
            qrPage: 0,
          });
        };

        reader.onerror = (error) => reject(error);
        reader.readAsDataURL(file);
      });

      pdfPromises.push(promise);
    }
  }

  try {
    const pdfsArray = await Promise.all(pdfPromises);
    const response = await instance.post("/api/Transaction/pdfs", pdfsArray);
    
    // Store all documents
    this.pdfDocuments = response.data.documents.map(doc => ({
      docId: doc.docId,
      docBase64: doc.docBase64,
     
    }));
    
    this.transactionId = response.data.transId;
    
   
   
    
  } catch (error) {
    console.error(error.response?.data?.message || error.message);
  }
},



    nextStep() {
      if (this.currentStep < 3) {
        this.currentStep++;
      }
    },
    prevStep() {
      if (this.currentStep > 0) {
        this.currentStep--;
      }
    },
    addRow() {
      this.signataires.push({ prenom: "", nom: "", email: "", mobile: "" });
    },
    removeRow(index) {
      
      this.signataires.splice(index, 1);
    },
  },
};
</script>
