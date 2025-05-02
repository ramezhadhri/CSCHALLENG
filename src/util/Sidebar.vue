<template>
  <div class="flex h-full flex-1 flex-col overflow-y-auto px-2 py-4 bg-white">
    <ul class="space-y-1">
        <!-- <li>
            <router-link
                to="/signer-existant"
                @click="linkClicked"
                class="group flex items-center gap-x-3.5 rounded-lg px-2.5 py-2 text-sm text-gray-700 hover:bg-gray-100"
                :class="{ 'router-link-exact-active': $route.path === '/signer-existant' }"
            >
              <img src="https://i.imgur.com/h6oYtI7.png" class="h-8 w-8 mx-2 flex-shrink-0" alt="Signer Icon">
              Signer
            </router-link>
        </li> -->
        <li>
          <router-link
              to="/demande_signature"
              @click="linkClicked"
              class="group flex items-center gap-x-3.5 rounded-lg px-2.5 py-2 text-sm text-gray-700 hover:bg-gray-100"
              :class="{ 'router-link-exact-active': $route.path === '/demande_signature' }"
          >
            <img src="https://i.imgur.com/NGuz9Wn.png" class="h-8 w-8 mx-2 flex-shrink-0" alt="Demander Signature Icon">
            Demander signature
          </router-link>
        </li>
         <!-- <li>
              <router-link
                to="/signer"
                @click="linkClicked"
                class="group flex items-center gap-x-3.5 rounded-lg px-2.5 py-2 text-sm text-gray-700 hover:bg-gray-100"
                :class="{ 'router-link-exact-active': $route.path === '/signer' }"
             >
                  <img src="https://i.imgur.com/sipjAkg.png" class="h-8 w-8 mx-2 flex-shrink-0" alt="Documents Icon">
                 Document à signer
              </router-link>
          </li> -->
         <li>
            <button
                type="button"
                @click="profilAccordionOpen = !profilAccordionOpen"
                 class="group flex w-full items-center gap-x-3.5 rounded-lg px-2.5 py-2 text-left text-sm text-gray-700 hover:bg-gray-100"
                aria-controls="profile-accordion-content" :aria-expanded="profilAccordionOpen"
            >
                <svg class="size-7 flex-shrink-0 mx-2" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="15" r="3"/><circle cx="9" cy="7" r="4"/><path d="M10 15H6a4 4 0 0 0-4 4v2"/><path d="m21.7 16.4-.9-.3"/><path d="m15.2 13.9-.9-.3"/><path d="m16.6 18.7.3-.9"/><path d="m19.1 12.2.3-.9"/><path d="m19.6 18.7-.4-1"/><path d="m16.8 12.3-.4-1"/><path d="m14.3 16.6 1-.4"/><path d="m20.7 13.8 1-.4"/></svg>
                Mon Profil
               <svg class="ml-auto size-4 text-gray-600 transition-transform duration-200" :class="{ 'rotate-180': profilAccordionOpen }" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>
            </button>
           
            <transition @enter="onAccordionEnter" @leave="onAccordionLeave">
                <div v-show="profilAccordionOpen" id="profile-accordion-content" class="overflow-hidden">
                  <ul class="pt-1 pl-4 space-y-1">
                      <li>
                        <router-link to="/info" @click="linkClicked" class="group flex items-center gap-x-2 rounded-lg py-2 px-2.5 text-sm text-gray-700 hover:bg-gray-100" :class="{'router-link-exact-active': $route.path === '/info'}">
                            <img src="https://i.imgur.com/CYpM8ri.png" class="h-6 w-6 flex-shrink-0 ml-[26px]" alt="Info Icon"> 
                            Mes Informations
                        </router-link>
                      </li>
                     <li>
                        <router-link to="/password" @click="linkClicked" class="group flex items-center gap-x-2 rounded-lg py-2 px-2.5 text-sm text-gray-700 hover:bg-gray-100" :class="{'router-link-exact-active': $route.path === '/password'}">
                            <img src="https://i.imgur.com/gFdf3lU.png" class="h-6 w-6 flex-shrink-0 ml-[26px]" alt="Password Icon">
                           Mot de passe
                        </router-link>
                      </li>
                     <li>
                       <router-link to="/signature" @click="linkClicked" class="group flex items-center gap-x-2 rounded-lg py-2 px-2.5 text-sm text-gray-700 hover:bg-gray-100" :class="{'router-link-exact-active': $route.path === '/signature'}">
                           <img src="https://i.imgur.com/Ykai7eZ.png" class="h-6 w-6 flex-shrink-0 ml-[26px]" alt="Signature Icon">
                           Ma signature
                       </router-link>
                     </li>
                     <li>
                       <router-link to="/certifdigigo" @click="linkClicked" class="group flex items-center gap-x-2 rounded-lg py-2 px-2.5 text-sm text-gray-700 hover:bg-gray-100" :class="{'router-link-exact-active': $route.path === '/certifdigigo'}">
                           <img src="https://i.imgur.com/doqjy1g.png" class="h-6 w-6 flex-shrink-0 ml-[26px]" alt="Digigo Icon">
                          Certificat DIGIGO
                       </router-link>
                    </li>
                  </ul>
                 </div>
            </transition>
          </li>
        <li>
           <router-link
               to="/contactus"
                @click="linkClicked"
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

<script>
import { inject } from 'vue';

export default {
  name: "Sidebar",
  props: {
     isMobileOpen: { type: Boolean, default: false }
  },
  emits: ['close-sidebar'],
  setup(_, { emit }) {
     const closeMobileSidebar = inject('closeMobileSidebar', () => {
          console.warn("closeMobileSidebar inject failed in Sidebar");
          emit('close-sidebar'); // Fallback to emit if inject fails
     });
     return { closeMobileSidebar };
  },
  data() {
    return {
      profilAccordionOpen: false,
    };
  },
   methods: {
     linkClicked() {
         if (this.isMobileOpen) {
             this.closeMobileSidebar(); // Use injected function
         }
    },
     onAccordionEnter(el) {
         el.style.height = 'auto'; const height = getComputedStyle(el).height;
         el.style.height = '0'; requestAnimationFrame(() => { el.style.height = height; });
         el.addEventListener('transitionend', () => { el.style.height = null; }, { once: true });
     },
      onAccordionLeave(el) {
          el.style.height = getComputedStyle(el).height;
          requestAnimationFrame(() => { el.style.height = '0'; });
     }
  },
   watch: {
    isMobileOpen(newVal) { if (!newVal) { this.profilAccordionOpen = false; } },
     $route(to, from) {
        const profileRoutes = ['/info', '/password', '/signature', '/certifdigigo'];
        if (!profileRoutes.includes(to.path)) this.profilAccordionOpen = false;
         if (this.isMobileOpen && to.path !== from.path) { // Close only on actual navigation
             this.closeMobileSidebar();
        }
     }
   }
};
</script>

<style scoped>
.router-link-exact-active {
  background-color: #e5e7eb; /* gray-200 */
  /* color: #1d4ed8; /* blue-700 */ /* Optional: remove color change on active if bg is enough */
  font-weight: 600;
}
/* Keep accordion styles */
#profile-accordion-content { transition: height 0.3s ease-in-out; overflow: hidden; }
</style>