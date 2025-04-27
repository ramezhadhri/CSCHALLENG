<template>
  <div>
    <h1 class="text-center text-2xl font-extrabold mb-16">Mes informations personnelles</h1>
    <div class="grid grid-cols-12 gap-24 px-16">
      <div class="col-span-6 flex flex-col justify-start">
        <h1 class="font-bold my-2 text-lg">Prénom:</h1>
        <input
          type="text"
          class="py-3 px-4 block w-full border border-gray-200 rounded-lg text-lg focus:border-blue-500 focus:ring-blue-500"
          placeholder="prénom"
          :disabled="isDisabled"
          :readonly="isReadonly"
          v-model="prenom"
        />
      </div>
      <div class="col-span-6 flex flex-col justify-start">
        <h1 class="font-bold my-2 text-lg">Nom:</h1>
        <input
          type="text"
          class="py-3 px-4 block w-full border border-gray-200 rounded-lg text-lg focus:border-blue-500 focus:ring-blue-500"
          placeholder="Nom"
          :disabled="isDisabled"
          :readonly="isReadonly"
          v-model="nom"
        />
      </div>
      <div class="col-span-6 flex flex-col justify-start">
        <h1 class="font-bold my-2 text-lg">Email:</h1>
        <input
          type="text"
          class="py-3 px-4 block w-full border border-gray-200 rounded-lg text-lg focus:border-blue-500 focus:ring-blue-500"
          placeholder="email"
          :disabled="isDisabled"
          :readonly="isReadonly"
          v-model="email"
        />
      </div>
      <div class="col-span-6 flex flex-col justify-start">
        <h1 class="font-bold my-2 text-lg">Téléphone:</h1>
        <div class="flex items-center border border-gray-200 rounded-lg focus:border-blue-500 focus:ring-blue-500">
          <label class="mx-2">
            <img width="40" height="40" src="https://img.icons8.com/color/48/tunisia.png" alt="tunisia" />
          </label>
          <input
            type="text"
            class="block w-full text-lg py-3 px-4"
            placeholder="Télephone"
            :disabled="isDisabled"
            :readonly="isReadonly"
            v-model="telephone"
            pattern="[0-9]{8}"
          />
        </div>
      </div>
    </div>
    <div class="flex justify-center">
      <button
        type="button"
        class="py-2 px-16 bg-[#3498DB] my-8 text-xl rounded font-bold text-gray-100"
        @click="toggleEdit"
      >
        {{ isEditing ? "Enregistrer" : "Modifier" }}
      </button>
    </div>
  </div>
</template>

<script>
import { jwtDecode } from 'jwt-decode';
//import axios from "../util/axios"
export default {
  name: "Information",
  data() {
    return {
      isEditing: false,
      isDisabled: true,
      isReadonly: true,
      prenom: "Ramez", 
      nom: "hadhri",
      email: "hadhriramez0@gmail.com",
      telephone: "52244300",
      userinfo: null,
    };
  },
  //mounted() {
  //  this.myinfo();
 // },
  methods: {
    toggleEdit() {
      this.isEditing = !this.isEditing;
      this.isDisabled = !this.isDisabled;
      this.isReadonly = !this.isReadonly;
    },
    // myinfo() {
    //   const token = localStorage.getItem("authToken");
    //   if (token) {
    //     try {
   
    //       console.log("token info:" + token);
    //       this.userinfo = jwtDecode(token);
    //       console.log("userinfo:" + this.userinfo);

          
    //       this.email = this.userinfo.email || "hadhriramez0@gmail.com"; 
    //       this.prenom = this.userinfo.prenom || "ramez";
    //       this.nom = this.userinfo.nom || "hadhri";
    //       this.telephone = this.userinfo.phone || "52244300";
    //     } catch (error) {
    //       console.error("Invalid token:", error);
    //       localStorage.removeItem("authToken");
    //       this.$router.push("/");
    //     }
    //   } else {
    //     console.log("No token found");
    //      this.$router.push("/");
    //   }
    // },
  },
};
</script>