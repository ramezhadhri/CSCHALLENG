<template>
  <div class="mx-4">
    <h1 class="text-center text-2xl font-extrabold mb-8">Mes Signatures</h1>
  </div>
  <div class="w-1/2 mx-auto border border-black px-8 py-8">
    <div class="">
      <h1
        v-if="signatureData.length === 0"
        class="text-lg font-bold text-center mb-8"
      >
        Ajouter Signature
      </h1>
      <!-- <h1 v-else class="text-lg font-bold text-center mb-8">Signature Confirmé</h1> -->
    </div>
    <div class="grid grid-cols-12 gap-4">
      <div class="col-span-12">
        <div class="flex items-center justify-center w-full">
          <label
            for="dropzone-file"
            v-if="signatureData.length === 0"
            class="flex flex-col items-center justify-center w-full h-64 border-2 border-gray-300 border-dashed rounded-lg cursor-pointer bg-gray-50"
          >
            <div class="flex flex-col items-center justify-center pt-5 pb-6">
              <svg
                class="w-8 h-8 mb-4 text-gray-500"
                aria-hidden="true"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 20 16"
              >
                <path
                  stroke="currentColor"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M13 13h3a3 3 0 0 0 0-6h-.025A5.56 5.56 0 0 0 16 6.5 5.5 5.5 0 0 0 5.207 5.021C5.137 5.017 5.071 5 5 5a4 4 0 0 0 0 8h2.167M10 15V6m0 0L8 8m2-2 2 2"
                />
              </svg>
              <p class="mb-2 text-sm text-gray-500">
                <span class="font-semibold">Click to upload</span> or drag and
                drop
              </p>
              <p class="text-xs text-gray-500">
                SVG, PNG, JPG, JPEG (MAX. 800x400px)
              </p>
            </div>
            <input
              id="dropzone-file"
              type="file"
              class="hidden"
              accept=".png, .jpg, .jpeg, .svg"
              @change="handleFileUpload"
            />
          </label>

          <!-- <div
            v-if="signatureImg"
            class="flex flex-col justify-center items-center w-full h-64 border-2 border-gray-300 border-dashed rounded-lg bg-gray-50"
          >
            <img
              :src="signatureImg"
              alt="Signature Preview"
              class="max-w-full max-h-full object-contain"
            />
          </div> -->
        </div>
        <h1
          v-if="signatureData.length > 0"
          class="text-lg font-bold text-center my-8"
        >
          Mes signatures enregistrées
        </h1>
        <div
          v-if="signatureData.length > 0 && signatureData.length < 4"
          class="col-span-12 grid grid-cols-12 gap-4 my-4"
        >
          <div
            v-for="(signature, index) in signatureData"
            :key="index"
            @click="this.signatureImg = signature"
            class="col-span-4 relative border border-2 border-gray-300 border-dashed rounded-lg"
          >
            <button
              @click.stop="removeSignature(index)"
              class="h-6 w-6 absolute right-[-10px] top-[-10px] bg-red-500 rounded-full flex flex-col justify-center items-center text-white"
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
                  d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0"
                />
              </svg>
            </button>
            <img
              :src="signature"
              alt="Signature Preview"
              class="h-full w-full object-contain"
            />
          </div>
          <div class="col-span-4" v-if="signatureData.length < 3">
            <label
              for="dropzone-file"
              class="flex flex-col items-center justify-center w-full h-full border border-2 border-gray-300 border-dashed rounded-lg cursor-pointer bg-gray-50"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke-width="1.5"
                stroke="currentColor"
                class="size-16 text-gray-800"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="M12 4.5v15m7.5-7.5h-15"
                />
              </svg>

              <div>
                <input
                  id="dropzone-file"
                  type="file"
                  class="hidden"
                  accept=".png, .jpg, .jpeg, .svg"
                  @change="handlefile"
                />
              </div>
            </label>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import axios from 'axios';
import instance from '../util/axios';
import { error } from 'pdf-lib';

export default {
  data() {
    return {
      signatureImg: "",
      signatureData: [],
    };
  },
  mounted(){
   
    
this.getsignatures();
  },
  methods: {
   

    async getsignatures() {
      try {
        const res = await instance.get("/api/Signature/getsignatures");
        this.signatureData = res.data;
        console.log("Signatures fetched successfully:", this.signatureData);
      } catch (error) {
        console.error("Error fetching signatures:", error.response?.data || error.message);
      }
    },



    removeSignature(indexToRemove) {
      if (indexToRemove < 0 || indexToRemove >= this.signatureData.length) {
        console.warn("Invalid index for removal:", indexToRemove);
        return;
      }

      const wasPreviewed = this.signatureData[indexToRemove] === this.signatureImg;


      this.signatureData.splice(indexToRemove, 1);


      if (this.signatureData.length === 0) {

        this.signatureImg = "";
      } else if (wasPreviewed) {

        this.signatureImg = this.signatureData[0];
      }

    },
    handleFileUpload(event) {
  const file = event.target.files[0];
  if (file) {
    if (this.signatureData.length >= 3) {
      alert("You can upload a maximum of 3 signatures.");
      event.target.value = null;
      return;
    }

    const validTypes = [
      "image/png",
      "image/jpeg",
      "image/jpg",
      "image/svg+xml",
    ];
    if (!validTypes.includes(file.type)) {
      alert(
        "Invalid file type! Please upload PNG, JPG, JPEG, or SVG images."
      );
      event.target.value = null;
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      if (this.signatureData.length < 3) {
        try {
          const token = localStorage.getItem("authToken");
          console.log(token);

          instance.post(
            "Signature/AddSignature",
            {
              
  signatureId: 0,
  signatureData: "string",
  signatureType: "string",
  userId: "string"

            }
          )
          .then((res) => {
            console.log("Signature added");
            // Optionally push to signatureData if you want to store it locally too
            // this.signatureData.push(reader.result);
          })
          .catch((error) => {
            console.log("Error adding signature:", error);
          });

        } catch (error) {
          console.log(error);
        }
      } else {
        alert("Maximum limit of 3 signatures reached.");
      }

      event.target.value = null;
    };

    reader.readAsDataURL(file);
  }
},

    handlefile(event) {
      const file = event.target.files[0];
      if (file) {
        if (this.signatureData.length >= 3) {
          alert("You can upload a maximum of 3 signatures.");

          event.target.value = null;
          return;
        }

        const validTypes = [
          "image/png",
          "image/jpeg",
          "image/jpg",
          "image/svg+xml",
        ];
        if (!validTypes.includes(file.type)) {
          alert(
            "Invalid file type! Please upload PNG, JPG, JPEG, or SVG images."
          );
          event.target.value = null;
          return;
        }

        const reader = new FileReader();
        reader.onload = () => {
          if (this.signatureData.length < 3) {
            this.signatureData.push(reader.result);
          } else {
            alert("Maximum limit of 3 signatures reached.");
          }

          event.target.value = null;
        };
        reader.readAsDataURL(file);
      }
    },
  },
};
</script>

