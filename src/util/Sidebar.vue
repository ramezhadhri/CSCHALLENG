<template>
  <div class="flex h-full min-h-screen flex-1 flex-col overflow-y-auto px-2 py-4 bg-white min-">
    <ul class="space-y-1 mt-24">
        <li>
          <router-link
              to="/demande_signature"
              class="group flex items-center gap-x-3.5 rounded-lg px-2.5 py-2 text-sm text-gray-700 hover:bg-gray-100"
              :class="{ 'router-link-exact-active': $route.path === '/demande_signature' }"
           >
            <img src="https://i.imgur.com/NGuz9Wn.png" class="h-8 w-8 mx-2 flex-shrink-0" alt="Demander Signature Icon">
            Demander signature
          </router-link>
        </li>
         <li>
            <button
                type="button"
                @click="toggleProfilAccordion"
                 class="group flex w-full items-center gap-x-3.5 rounded-lg px-2.5 py-2 text-left text-sm text-gray-700 hover:bg-gray-100"
                aria-controls="profile-accordion-content" :aria-expanded="profilAccordionOpen"
            >
                <svg class="size-7 flex-shrink-0 mx-2" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="15" r="3"/><circle cx="9" cy="7" r="4"/><path d="M10 15H6a4 4 0 0 0-4 4v2"/><path d="m21.7 16.4-.9-.3"/><path d="m15.2 13.9-.9-.3"/><path d="m16.6 18.7.3-.9"/><path d="m19.1 12.2.3-.9"/><path d="m19.6 18.7-.4-1"/><path d="m16.8 12.3-.4-1"/><path d="m14.3 16.6 1-.4"/><path d="m20.7 13.8 1-.4"/></svg>
                Mon Profil
               <svg class="ml-auto size-4 text-gray-600" :class="{ 'rotate-180': profilAccordionOpen }" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>
            </button>

            <div v-show="profilAccordionOpen" id="profile-accordion-content" class="mt-1">
              <ul class="pl-4 space-y-1">
                  <li>
                    <router-link to="/info" class="group flex items-center gap-x-2 rounded-lg py-2 px-2.5 text-sm text-gray-700 hover:bg-gray-100" :class="{'router-link-exact-active': $route.path === '/info'}">
                        <img src="https://i.imgur.com/CYpM8ri.png" class="h-6 w-6 flex-shrink-0 ml-7" alt="Info Icon">
                        Mes Informations
                    </router-link>
                  </li>
                 <li>
                    <router-link to="/password" class="group flex items-center gap-x-2 rounded-lg py-2 px-2.5 text-sm text-gray-700 hover:bg-gray-100" :class="{'router-link-exact-active': $route.path === '/password'}">
                        <img src="https://i.imgur.com/gFdf3lU.png" class="h-6 w-6 flex-shrink-0 ml-7" alt="Password Icon">
                       Mot de passe
                    </router-link>
                  </li>
                 <li>
                   <router-link to="/signature" class="group flex items-center gap-x-2 rounded-lg py-2 px-2.5 text-sm text-gray-700 hover:bg-gray-100" :class="{'router-link-exact-active': $route.path === '/signature'}">
                       <img src="https://i.imgur.com/Ykai7eZ.png" class="h-6 w-6 flex-shrink-0 ml-7" alt="Signature Icon">
                       Mes Signatures
                   </router-link>
                 </li>
                 <li>
                   <router-link to="/certifdigigo" class="group flex items-center gap-x-2 rounded-lg py-2 px-2.5 text-sm text-gray-700 hover:bg-gray-100" :class="{'router-link-exact-active': $route.path === '/certifdigigo'}">
                       <img src="https://i.imgur.com/doqjy1g.png" class="h-6 w-6 flex-shrink-0 ml-7" alt="Digigo Icon">
                      Certificat DIGIGO
                   </router-link>
                </li>
              </ul>
             </div>
          </li>
        <li>
           <router-link
               to="/contactus"
                 class="group flex items-center gap-x-3.5 rounded-lg px-2.5 py-2 text-sm text-gray-700 hover:bg-gray-100"
                 :class="{'router-link-exact-active': $route.path === '/contactus'}"
            >
               <img src="https://i.imgur.com/Wbc5e8v.png" class="h-8 w-8 mx-2 flex-shrink-0" alt="Contact Icon">
               Nous Contacter
           </router-link>
        </li>
     </ul>
  </div>
</template>

<script setup>
import { ref, watch } from 'vue';
import { useRoute, RouterLink } from 'vue-router';

const profilAccordionOpen = ref(false);
const route = useRoute();

const toggleProfilAccordion = () => {
    profilAccordionOpen.value = !profilAccordionOpen.value;
}

watch(() => route.path, (newPath) => {
  const profileRoutes = ['/info', '/password', '/signature', '/certifdigigo'];
  if (profileRoutes.includes(newPath)) {
     if (!profilAccordionOpen.value) {
        profilAccordionOpen.value = true;
     }
  }
}, { immediate: true });

</script>

<style scoped>
.router-link-exact-active {
  background-color: #e5e7eb;
  font-weight: 600;
}


.rotate-180 {
  transform: rotate(180deg);
}
.ml-auto.size-4 {
  transition: transform 0.2s ease-in-out;
}
</style>